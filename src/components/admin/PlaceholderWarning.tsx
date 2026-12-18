import type { Payload, ServerProps } from 'payload'
import LaunchBanner from './dashboard/LaunchBanner'
import { guideContent } from '@/seed/sample/guides'
import {
  SAMPLE_ABOUT_MARKER, SAMPLE_GUIDE_SLUGS, SAMPLE_LEAD_PHONES, SAMPLE_MEDIA_PREFIX, SAMPLE_PROJECT_SLUGS, SAMPLE_SETTINGS, SAMPLE_TESTIMONIAL_NAMES,
} from '@/seed/sample/registry'

const PATTERN = /PLACEHOLDER|\[SAMPLE|\[PROJECT COUNT\]|UPDATE BEFORE LAUNCH/
const GLOBAL_LABEL = { siteSettings: 'Site Settings', rates: 'Rates', aboutPage: 'About page' } as const

/** "projects: G+1 family home". With locale 'all' a localized title comes back as { en, hi }. */
function label(slug: string, d: Record<string, unknown>) {
  const raw = d.title ?? d.question ?? d.clientName
  const text = typeof raw === 'string' ? raw : (raw as Record<string, string> | null | undefined)?.en
  return `${slug}: ${text || `#${String(d.id)}`}`
}

/** Published content that still holds PLACEHOLDER, [SAMPLE, [PROJECT COUNT] or UPDATE BEFORE LAUNCH. */
async function placeholders(payload: Payload) {
  const hits: string[] = []
  for (const slug of ['services', 'projects', 'testimonials', 'guides', 'faqs', 'pages'] as const) {
    const res = await payload.find({
      collection: slug, limit: 500, depth: 0, locale: 'all', pagination: false,
      where: slug === 'services' || slug === 'faqs' || slug === 'pages' ? undefined : { status: { equals: 'published' } },
    })
    for (const d of res.docs) if (PATTERN.test(JSON.stringify(d))) hits.push(label(slug, d as unknown as Record<string, unknown>))
  }
  for (const slug of ['siteSettings', 'rates', 'aboutPage'] as const) {
    if (PATTERN.test(JSON.stringify(await payload.findGlobal({ slug, depth: 0, locale: 'all' })))) hits.push(`Settings → ${GLOBAL_LABEL[slug]}`)
  }
  return [...new Set(hits)]
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const isDemoFile = (m: unknown) => typeof m === 'object' && !!m && String((m as { filename?: string }).filename ?? '').startsWith(SAMPLE_MEDIA_PREFIX)

/** Demo content from `npm run samples:publish` that is still live. Nothing on the website marks it, so list it here. */
async function demoContent(payload: Payload) {
  const published = { status: { equals: 'published' } }
  const [s, about, projects, testimonials, leads, media, guides] = await Promise.all([
    payload.findGlobal({ slug: 'siteSettings', depth: 0 }),
    payload.findGlobal({ slug: 'aboutPage', depth: 1, locale: 'en' }),
    payload.count({ collection: 'projects', where: { and: [{ slug: { in: [...SAMPLE_PROJECT_SLUGS] } }, published] } }),
    payload.count({ collection: 'testimonials', where: { and: [{ clientName: { in: [...SAMPLE_TESTIMONIAL_NAMES] } }, published] } }),
    payload.count({ collection: 'leads', where: { phone: { in: SAMPLE_LEAD_PHONES } } }),
    payload.count({ collection: 'media', where: { filename: { like: SAMPLE_MEDIA_PREFIX } } }),
    payload.find({ collection: 'guides', locale: 'en', depth: 0, pagination: false, limit: 20, where: { and: [{ slug: { in: [...SAMPLE_GUIDE_SLUGS] } }, published] } }),
  ])
  const out: string[] = []
  if (s.phone === SAMPLE_SETTINGS.phone || s.whatsapp === SAMPLE_SETTINGS.whatsapp) out.push('Site Settings: phone / WhatsApp are demo numbers – put in the real business numbers')
  const social = SAMPLE_SETTINGS.social as Record<string, string>
  if (Object.entries(s.social ?? {}).some(([k, v]) => v && v === social[k])) out.push('Site Settings: social links are guesses – link your real pages, or clear them')
  if (s.stats?.projectCount === SAMPLE_SETTINGS.projectCount) out.push(`Site Settings: “Projects completed” shows the demo number ${SAMPLE_SETTINGS.projectCount}`)
  if (s.seo?.geoLat === SAMPLE_SETTINGS.geo.lat && s.seo?.geoLng === SAMPLE_SETTINGS.geo.lng) out.push('Site Settings: the map pin (latitude / longitude) is approximate – set the exact office location')
  if ((about.story ?? '').includes(SAMPLE_ABOUT_MARKER)) out.push('About page: the story is demo text – add Rahul’s own story')
  if (isDemoFile(about.founderPhoto) || (about.teamPhotos ?? []).some((t) => isDemoFile(t.image))) out.push('About page: founder and team pictures are illustrations – upload real photos')
  if (projects.totalDocs) out.push(`Projects: ${plural(projects.totalDocs, 'demo project')} published (invented work)`)
  if (testimonials.totalDocs) out.push(`Testimonials: ${plural(testimonials.totalDocs, 'demo testimonial')} published (invented clients)`)
  const demoGuides = guides.docs.filter((g) => g.excerpt === guideContent[g.slug as keyof typeof guideContent]?.excerpt.en).length
  if (demoGuides) out.push(`Guides: ${plural(demoGuides, 'guide')} with the demo text – check the facts (rates, LDA steps) before launch`)
  if (media.totalDocs) out.push(`Media: ${plural(media.totalDocs, 'demo illustration')} on service, project and guide pages – replace with real photos`)
  if (leads.totalDocs) out.push(`Leads: ${plural(leads.totalDocs, 'demo lead')} in the CRM (phone numbers 99990001xx)`)
  return out
}

/** Dashboard banner: placeholder text and demo content that must be replaced before launch. Admin only. */
export default async function PlaceholderWarning({ payload, user }: Pick<ServerProps, 'payload' | 'user'>) {
  if (user?.role !== 'admin') return null
  const [p, d] = await Promise.all([placeholders(payload), demoContent(payload)])
  if (p.length === 0 && d.length === 0) return null
  return <LaunchBanner placeholders={p} demo={d} />
}
