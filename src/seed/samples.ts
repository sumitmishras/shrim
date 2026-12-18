import 'dotenv/config'
import crypto from 'crypto'
import fs from 'fs'
import os from 'os'
import path from 'path'
import sharp from 'sharp'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { lexical } from './lexical'
import { about as seedAbout } from './pages'
import { guides as seedGuides } from './data'
import { addDaysIST, istDayStart, todayIST } from '../lib/crm/dates'
import { estimate, rateServiceKey, type RatesData } from '../lib/leads/estimate'
import { CONSENT_VERSION } from '../lib/leads/options'
import { about, images, leads, projects, serviceImages, testimonials, type SampleLead } from './sample/content'
import { guideContent } from './sample/guides'
import {
  SAMPLE_ABOUT_MARKER, SAMPLE_GUIDE_SLUGS, SAMPLE_LEAD_PHONES, SAMPLE_MEDIA_PREFIX, SAMPLE_PROJECT_SLUGS, SAMPLE_SETTINGS, SAMPLE_TESTIMONIAL_NAMES,
} from './sample/registry'

/**
 * Demo content for LOCAL REVIEW ONLY. Never run against the live database.
 *   npm run samples:publish    fills the whole site with demo content: projects, testimonials, guides, About page,
 *                              contact details, illustrations and CRM leads (run it again to start fresh)
 *   npm run samples:unpublish  removes the demo content again and puts the placeholders back.
 *                              Anything you have edited since (a project, testimonial, guide or setting) is left alone.
 * Every name, number and picture in the demo is invented. The admin dashboard lists what is still demo content.
 */
const mode = process.argv[2]
type Id = number
const hex = () => crypto.randomBytes(12).toString('hex')

async function main() {
  if (mode !== 'publish' && mode !== 'unpublish') {
    console.error('Usage: samples.ts publish|unpublish')
    process.exit(1)
  }
  const payload = await getPayload({ config })
  const log = (m: string) => payload.logger.info(`[samples] ${m}`)
  if (mode === 'publish') await publish(payload, log)
  else await unpublish(payload, log)
  log('done. If a production server (npm start) is running, restart it to clear its page cache.')
  process.exit(0)
}

type Log = (m: string) => void

// ---------------------------------------------------------------- helpers
const serviceIdsOf = async (payload: Payload) => {
  const res = await payload.find({ collection: 'services', limit: 50, depth: 0, pagination: false })
  return Object.fromEntries(res.docs.map((d) => [d.slug, d.id])) as Record<string, Id>
}

async function sampleMediaIds(payload: Payload) {
  const res = await payload.find({ collection: 'media', where: { filename: { like: SAMPLE_MEDIA_PREFIX } }, limit: 1000, depth: 0, pagination: false })
  return new Set(res.docs.filter((m) => m.filename?.startsWith(SAMPLE_MEDIA_PREFIX)).map((m) => m.id))
}

const idOf = (v: unknown) => (typeof v === 'object' && v ? (v as { id: Id }).id : (v as Id | null | undefined))

/** Date-only fields: noon UTC keeps the same calendar day in IST. */
const dayIso = (offsetDays: number) => `${addDaysIST(todayIST(), offsetDays)}T12:00:00.000Z`

/** A moment `daysAgo` days back at `hour` IST, never in the future. */
function moment(daysAgo: number, hour: number) {
  const t = istDayStart(addDaysIST(todayIST(), -daysAgo)).getTime() + hour * 3_600_000 + (hour * 7 % 50) * 60_000
  return Math.min(t, Date.now() - 5 * 60_000)
}

// ---------------------------------------------------------------- remove (shared by both modes)
/**
 * Deletes demo projects, testimonials and leads that still match the demo text, so a demo entry the owner has
 * since turned into a real one is never deleted. Returns what was kept.
 */
async function removeDemoDocs(payload: Payload, log: Log) {
  const kept: string[] = []
  const ls = await payload.find({ collection: 'leads', where: { phone: { in: SAMPLE_LEAD_PHONES } }, limit: 200, depth: 0, pagination: false })
  let n = 0
  for (const l of ls.docs) {
    if (leads.some((d) => d.phone === l.phone && d.name === l.name)) { await payload.delete({ collection: 'leads', id: l.id }); n++ } else kept.push(`lead ${l.reference} (${l.name})`)
  }
  const ts = await payload.find({ collection: 'testimonials', locale: 'en', where: { clientName: { in: [...SAMPLE_TESTIMONIAL_NAMES] } }, limit: 50, depth: 0, pagination: false })
  let t = 0
  for (const doc of ts.docs) {
    if (testimonials.some((d) => d.clientName === doc.clientName && d.text.en === doc.text)) { await payload.delete({ collection: 'testimonials', id: doc.id }); t++ } else kept.push(`testimonial "${doc.clientName}"`)
  }
  const ps = await payload.find({ collection: 'projects', locale: 'en', where: { slug: { in: [...SAMPLE_PROJECT_SLUGS] } }, limit: 50, depth: 0, pagination: false })
  let p = 0
  for (const doc of ps.docs) {
    if (projects.some((d) => d.slug === doc.slug && d.title.en === doc.title)) { await payload.delete({ collection: 'projects', id: doc.id }); p++ } else kept.push(`project /${doc.slug}`)
  }
  log(`removed ${p} demo projects, ${t} testimonials, ${n} leads`)
  return kept
}

async function deleteSampleMedia(payload: Payload, log: Log) {
  const ids = [...(await sampleMediaIds(payload))]
  for (const id of ids) await payload.delete({ collection: 'media', id })
  // Placeholder pictures from the earlier samples script.
  const legacy = await payload.delete({ collection: 'media', where: { alt: { like: '[SAMPLE' } } })
  log(`deleted ${ids.length + legacy.docs.length} demo pictures`)
}

// ---------------------------------------------------------------- publish
async function publish(payload: Payload, log: Log) {
  const kept = await removeDemoDocs(payload, log)
  // The seed's "[SAMPLE – REPLACE]" placeholder projects + testimonials are replaced by the demo ones.
  // (`npm run seed` creates them again as drafts if you ever need them.)
  await payload.delete({ collection: 'projects', where: { slug: { like: 'sample-project-' } } })
  await payload.delete({ collection: 'testimonials', where: { clientName: { like: '[SAMPLE' } } })
  await deleteSampleMedia(payload, log)

  const media = await createMedia(payload, log)
  const svc = await serviceIdsOf(payload)
  const admin = (await payload.find({ collection: 'users', where: { role: { equals: 'admin' } }, limit: 1, depth: 0 })).docs[0]
  if (!admin) throw new Error('No admin user. Run `npm run seed` first.')

  // Site settings: contact numbers, social links, project count, hero picture, map pin.
  const s = await payload.findGlobal({ slug: 'siteSettings', depth: 0 })
  await payload.updateGlobal({
    slug: 'siteSettings', depth: 0,
    data: {
      phone: SAMPLE_SETTINGS.phone, whatsapp: SAMPLE_SETTINGS.whatsapp, social: { ...SAMPLE_SETTINGS.social },
      stats: { ...s.stats, projectCount: SAMPLE_SETTINGS.projectCount },
      hero: { video: idOf(s.hero?.video) ?? null, poster: idOf(s.hero?.poster) ?? null, image: media['hero-home'] },
      seo: { ...s.seo, geoLat: SAMPLE_SETTINGS.geo.lat, geoLng: SAMPLE_SETTINGS.geo.lng },
    } as never,
  })
  log('site settings: phone, WhatsApp, social links, project count, hero, map pin')

  // About page: story, founder and team pictures.
  await payload.updateGlobal({
    slug: 'aboutPage', locale: 'en', depth: 0,
    data: { story: about.story.en, founderPhoto: media[about.founder], teamPhotos: about.team.map((m) => ({ image: media[m.image], caption: m.caption.en })) } as never,
  })
  const a = await payload.findGlobal({ slug: 'aboutPage', locale: 'en', depth: 0 })
  await payload.updateGlobal({
    slug: 'aboutPage', locale: 'hi', depth: 0,
    data: { story: about.story.hi, teamPhotos: (a.teamPhotos ?? []).map((row, i) => ({ ...row, image: idOf(row.image), caption: about.team[i]?.caption.hi })) } as never,
  })
  log('about page: story, founder photo, 4 team photos')

  // Services: card + hero pictures.
  for (const [slug, key] of Object.entries(serviceImages)) {
    if (svc[slug]) await payload.update({ collection: 'services', id: svc[slug], depth: 0, data: { cardImage: media[key], heroImage: media[key] } })
  }
  log('services: card and hero pictures')

  // Projects (oldest first) and their testimonials.
  const projectIds: Record<string, Id> = {}
  for (const p of [...projects].sort((x, y) => y.age - x.age)) {
    const exists = await payload.find({ collection: 'projects', where: { slug: { equals: p.slug } }, limit: 1, depth: 0 })
    if (exists.docs[0]) { kept.push(`project /${p.slug} (not recreated)`); continue }
    const doc = await payload.create({
      collection: 'projects', locale: 'en', depth: 0,
      data: {
        title: p.title.en, slug: p.slug, service: svc[p.service], area: p.area, plotSize: p.plotSize, builtUpArea: p.builtUpArea, duration: p.duration,
        budgetRange: p.budgetRange, showBudgetPublicly: p.showBudgetPublicly, challenge: p.challenge.en, solution: p.solution.en, result: p.result.en,
        beforeImages: [{ image: media[p.before] }], afterImages: [{ image: media[p.after] }], gallery: p.gallery.map((k) => ({ image: media[k] })),
        featured: p.featured, status: 'published', createdAt: new Date(moment(p.age, 11)).toISOString(),
      } as never,
    })
    await payload.update({ collection: 'projects', id: doc.id, locale: 'hi', depth: 0, data: { title: p.title.hi, challenge: p.challenge.hi, solution: p.solution.hi, result: p.result.hi } })
    projectIds[p.slug] = doc.id
  }
  let tCount = 0
  for (const t of testimonials) {
    const project = projectIds[t.project]
    if ((await payload.count({ collection: 'testimonials', where: { clientName: { equals: t.clientName } } })).totalDocs) continue // an edited one was kept
    const doc = await payload.create({
      collection: 'testimonials', locale: 'en', depth: 0,
      data: { clientName: t.clientName, area: t.area, service: svc[t.service], project, text: t.text.en, rating: t.rating, consentToPublish: true, status: 'published' } as never,
    })
    await payload.update({ collection: 'testimonials', id: doc.id, locale: 'hi', depth: 0, data: { text: t.text.hi } })
    if (project) await payload.update({ collection: 'projects', id: project, depth: 0, data: { testimonial: doc.id } })
    tCount++
  }
  log(`${Object.keys(projectIds).length} projects (${projects.filter((p) => p.featured && projectIds[p.slug]).length} featured), ${tCount} testimonials`)

  // Guides: full articles, covers, published.
  for (const slug of SAMPLE_GUIDE_SLUGS) {
    const c = guideContent[slug]
    let g = (await payload.find({ collection: 'guides', where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0]
    if (!g) {
      const seed = seedGuides.find((x) => x.slug === slug)!
      g = await payload.create({ collection: 'guides', locale: 'en', depth: 0, data: { slug, title: seed.title.en, outline: seed.outline.en, status: 'draft' } })
      await payload.update({ collection: 'guides', id: g.id, locale: 'hi', depth: 0, data: { title: seed.title.hi, outline: seed.outline.hi } })
    }
    const text = (l: 'en' | 'hi') => ({ excerpt: c.excerpt[l], content: lexical(c.content[l]), metaTitle: c.metaTitle[l], metaDescription: c.metaDescription[l] })
    await payload.update({
      collection: 'guides', id: g.id, locale: 'en', depth: 0,
      data: { ...text('en'), cover: media[c.cover], relatedService: svc[c.relatedService], author: 'Rahul Tripathi', publishedAt: dayIso(-c.publishedDaysAgo), status: 'published' } as never,
    })
    await payload.update({ collection: 'guides', id: g.id, locale: 'hi', depth: 0, data: text('hi') as never })
  }
  log(`${SAMPLE_GUIDE_SLUGS.length} guides written and published`)

  await createLeads(payload, admin.id, log)

  if (kept.length) log(`left alone because they were edited: ${kept.join('; ')}`)
}

async function createMedia(payload: Payload, log: Log) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'shrim-samples-'))
  const ids: Record<string, Id> = {}
  try {
    for (const [key, spec] of Object.entries(images)) {
      const file = path.join(dir, `${SAMPLE_MEDIA_PREFIX}${key}.jpg`)
      await sharp(Buffer.from(spec.svg())).jpeg({ quality: 84, progressive: true, mozjpeg: true }).toFile(file)
      const m = await payload.create({ collection: 'media', locale: 'en', depth: 0, data: { alt: spec.alt.en }, filePath: file })
      await payload.update({ collection: 'media', id: m.id, locale: 'hi', depth: 0, data: { alt: spec.alt.hi } })
      ids[key] = m.id
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
  log(`${Object.keys(ids).length} illustrations created in Media`)
  return ids
}

const PIPELINE = ['new', 'contacted', 'qualified', 'site-visit', 'quotation-sent', 'negotiation', 'won'] as const
const pathTo = (final: SampleLead['status']) => (final === 'lost' ? ['new', 'contacted', 'lost'] : PIPELINE.slice(0, PIPELINE.indexOf(final) + 1))

async function createLeads(payload: Payload, adminId: Id, log: Log) {
  const admin = await payload.findByID({ collection: 'users', id: adminId, depth: 0 })
  const [en, hi] = await Promise.all([payload.findGlobal({ slug: 'rates', depth: 0 }), payload.findGlobal({ slug: 'rates', depth: 0, locale: 'hi' })])
  const rates: RatesData = {
    rates: (en.rates ?? []).map((x) => ({ service: x.service, tier: x.tier, rate: x.rate })),
    extras: (en.extras ?? []).map((x) => ({ key: x.key, label: x.label ?? '', pricing: x.pricing, value: x.value })),
    breakdown: (en.breakdown ?? []).map((x) => ({ service: x.service, label: x.label, percent: x.percent })),
    rangePercent: en.rangePercent ?? 10,
  }
  const calculator = (c: NonNullable<SampleLead['calc']>) => {
    const est = estimate(rates, c)
    const key = rateServiceKey[c.service]
    const breakdown = (en.breakdown ?? []).map((x, i) => ({ service: x.service, label: x.label, label_hi: hi.breakdown?.[i]?.label ?? x.label, percent: x.percent }))
      .filter((x) => x.service === key).map(({ label, label_hi, percent }) => ({ label, label_hi, percent }))
    return { inputs: c, estimate: est && { rate: est.rate, builtUp: est.builtUp, extrasTotal: est.extrasTotal, low: est.low, high: est.high, breakdown }, ratesAreSample: !!en.sampleData }
  }
  const today = todayIST(), monthStart = `${today.slice(0, 8)}01`
  let made = 0
  for (const l of leads) {
    const taken = await payload.find({ collection: 'leads', where: { phone: { equals: l.phone } }, limit: 1, depth: 0 })
    if (taken.docs[0]) continue // a non-demo lead uses this number: leave it alone
    const created = moment(l.daysAgo, l.hour)
    // Recent wins always fall in the current month, so "Won this month" is never empty in the demo.
    let wonYmd: string | undefined
    if (l.won) {
      const d = addDaysIST(today, -l.won.daysAgo)
      wonYmd = l.won.daysAgo <= 7 && d < monthStart ? monthStart : d
    }
    const doc = await payload.create({
      collection: 'leads', overrideAccess: true, user: admin, depth: 0,
      data: {
        name: l.name, phone: l.phone, service: l.service, locality: l.locality,
        areaSize: l.areaSize ?? (l.calc ? `${l.calc.area} sq ft` : undefined), floors: l.floors ?? (l.calc ? String(l.calc.floors) : undefined),
        plotStatus: l.plotStatus, budgetBand: l.budgetBand, timeline: l.timeline, message: l.message,
        preferredVisitDate: l.visit ? dayIso(l.visit.inDays) : undefined, preferredVisitSlot: l.visit?.slot,
        source: l.source, sourceDetail: l.sourceDetail, calculator: l.calc ? calculator(l.calc) : undefined,
        status: l.status, lostReason: l.lostReason, nextFollowUp: l.followUp !== undefined ? dayIso(l.followUp) : undefined,
        quotationAmount: l.quotation, wonAmount: l.won?.amount, wonDate: wonYmd ? `${wonYmd}T12:00:00.000Z` : undefined,
        attribution: l.attr ? { ...l.attr, firstVisitAt: new Date(created - 18 * 60_000).toISOString() } : undefined,
        consent: l.source === 'manual' ? { given: false } : { given: true, at: new Date(created).toISOString(), textVersion: CONSENT_VERSION },
        notes: (l.notes ?? []).map((x) => ({ note: x.text })),
        createdAt: new Date(created).toISOString(),
      } as never,
    })
    // A believable timeline: the hooks stamp everything "now", so set the history and note times directly.
    const steps = pathTo(l.status)
    const end = wonYmd ? istDayStart(wonYmd).getTime() + 15 * 3_600_000 : l.status === 'lost' ? created + (Date.now() - created) * 0.5 : created + (Date.now() - created) * 0.85
    const at = (i: number) => new Date(i === 0 ? created : Math.min(Date.now() - 60_000, created + ((end - created) * i) / Math.max(1, steps.length - 1))).toISOString()
    const history = steps.map((to, i) => ({ id: hex(), from: i === 0 ? null : steps[i - 1], to, at: at(i), by: i === 0 ? null : adminId }))
    const notes = (doc.notes ?? []).map((x, i) => ({ id: x.id, note: x.note, author: adminId, at: new Date(Math.max(created + 3_600_000, moment(l.notes![i].daysAgo, 17))).toISOString() }))
    await payload.db.updateOne({
      collection: 'leads', id: doc.id,
      data: { statusHistory: history, notes, updatedAt: history.at(-1)!.at } as never,
    })
    made++
  }
  log(`${made} CRM leads (new, follow-ups due and overdue, quotations, won, lost) from Google Ads, Meta, Google Business, organic, WhatsApp and walk-ins`)
}

// ---------------------------------------------------------------- unpublish
async function unpublish(payload: Payload, log: Log) {
  const kept = await removeDemoDocs(payload, log)
  const sample = await sampleMediaIds(payload)
  const isSample = (v: unknown) => sample.has(idOf(v) as Id)

  // The earlier samples script published the seed placeholders: hide them again.
  const legacy = await payload.find({ collection: 'projects', where: { slug: { like: 'sample-project-' } }, limit: 10, depth: 0 })
  for (const p of legacy.docs) await payload.update({ collection: 'projects', id: p.id, depth: 0, data: { status: 'draft', featured: false, beforeImages: [], afterImages: [], gallery: [] } })
  await payload.update({ collection: 'testimonials', where: { clientName: { like: '[SAMPLE' } }, depth: 0, data: { status: 'draft', consentToPublish: false } })

  // Settings: put back only what still holds a demo value.
  const s = await payload.findGlobal({ slug: 'siteSettings', depth: 0 })
  const social = Object.fromEntries(Object.entries(s.social ?? {}).map(([k, v]) => [k, v && v === (SAMPLE_SETTINGS.social as Record<string, string>)[k] ? null : v]))
  await payload.updateGlobal({
    slug: 'siteSettings', depth: 0,
    data: {
      phone: s.phone === SAMPLE_SETTINGS.phone ? 'PLACEHOLDER' : s.phone,
      whatsapp: s.whatsapp === SAMPLE_SETTINGS.whatsapp ? 'PLACEHOLDER' : s.whatsapp,
      social,
      stats: { ...s.stats, projectCount: s.stats?.projectCount === SAMPLE_SETTINGS.projectCount ? '[PROJECT COUNT]' : s.stats?.projectCount },
      hero: { video: isSample(s.hero?.video) ? null : idOf(s.hero?.video) ?? null, poster: isSample(s.hero?.poster) ? null : idOf(s.hero?.poster) ?? null, image: isSample(s.hero?.image) ? null : idOf(s.hero?.image) ?? null },
      seo: { ...s.seo, ...(s.seo?.geoLat === SAMPLE_SETTINGS.geo.lat && s.seo?.geoLng === SAMPLE_SETTINGS.geo.lng ? { geoLat: null, geoLng: null } : {}) },
    } as never,
  })

  // About page.
  const a = await payload.findGlobal({ slug: 'aboutPage', locale: 'en', depth: 0 })
  const team = (a.teamPhotos ?? []).filter((row) => !isSample(row.image)).map((row) => ({ ...row, image: idOf(row.image) }))
  const restoreStory = (a.story ?? '').includes(SAMPLE_ABOUT_MARKER)
  await payload.updateGlobal({
    slug: 'aboutPage', locale: 'en', depth: 0,
    data: { ...(restoreStory ? { story: seedAbout.story.en } : {}), founderPhoto: isSample(a.founderPhoto) ? null : idOf(a.founderPhoto) ?? null, teamPhotos: team } as never,
  })
  if (restoreStory) await payload.updateGlobal({ slug: 'aboutPage', locale: 'hi', depth: 0, data: { story: seedAbout.story.hi } })

  // Services lose the demo pictures.
  const svcs = await payload.find({ collection: 'services', limit: 50, depth: 0, pagination: false })
  for (const d of svcs.docs) {
    if (isSample(d.cardImage) || isSample(d.heroImage)) {
      await payload.update({ collection: 'services', id: d.id, depth: 0, data: { cardImage: isSample(d.cardImage) ? null : idOf(d.cardImage), heroImage: isSample(d.heroImage) ? null : idOf(d.heroImage) } as never })
    }
  }

  // Guides go back to draft (the text stays as a starting point) unless they were edited.
  for (const slug of SAMPLE_GUIDE_SLUGS) {
    const g = (await payload.find({ collection: 'guides', locale: 'en', where: { slug: { equals: slug } }, limit: 1, depth: 0 })).docs[0]
    if (!g) continue
    if (g.excerpt !== guideContent[slug].excerpt.en) { kept.push(`guide /${slug}`); continue }
    await payload.update({ collection: 'guides', id: g.id, depth: 0, data: { status: 'draft', cover: isSample(g.cover) ? null : idOf(g.cover) } as never })
  }

  await deleteSampleMedia(payload, log)
  log('settings, About page, services and guides put back to their placeholders')
  if (kept.length) log(`left alone because they were edited: ${kept.join('; ')}`)
}

main().catch((e) => { console.error(e); process.exit(1) })
