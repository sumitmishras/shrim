import Link from 'next/link'
import { Suspense } from 'react'
import type { ServerProps } from 'payload'
import { CHANNELS, CHANNEL_LABEL, getDashboardStats, STATUS_LABEL, type LeadRow } from '@/lib/crm/stats'
import { addDaysIST, istDayStart, istParts, todayIST } from '@/lib/crm/dates'
import { L } from '@/lib/leads/labels'
import { formatMoney } from '@/lib/leads/estimate'
import { greetingMessage, waLink } from '@/lib/crm/whatsapp'
import PlaceholderWarning from './PlaceholderWarning'
import SendDigestButton from './SendDigestButton'
import AttentionTabs from './dashboard/AttentionTabs'
import SourceTable from './dashboard/SourceTable'
import DashSkeleton from './dashboard/Skeleton'
import Icon, { type IconName } from './dashboard/Icon'

const LEADS = '/admin/collections/leads'
/** Leads list URL filtered by one or more [field, op, value] conditions. */
const where = (...conds: [string, string, string][]) =>
  `${LEADS}?${new URLSearchParams(conds.map(([f, op, v], i) => [`where[and][${i}][${f}][${op}]`, v]))}`
const OPEN: [string, string, string] = ['status', 'not_in', 'won,lost']

function Row({ l, note, tone }: { l: LeadRow; note?: string; tone?: 'danger' }) {
  const meta = [L.service[l.service ?? ''], l.locality].filter(Boolean)
  return (
    <li className={`shrim-row${tone === 'danger' ? ' is-overdue' : ''}`}>
      <Link href={`${LEADS}/${l.id}`} className="shrim-row-main">
        <span className="shrim-avatar" aria-hidden="true">{l.name.trim().charAt(0).toUpperCase() || '?'}</span>
        <span className="shrim-row-text">
          <strong>{l.name}</strong>
          <span>
            {meta.length ? meta.map((m, i) => <span key={i}>{i > 0 && ' · '}{m}</span>) : STATUS_LABEL[l.status]}
            {note && <em> · {note}</em>}
          </span>
        </span>
      </Link>
      <span className="shrim-row-side">
        {l.scoreBand && <span className={`shrim-band band-${l.scoreBand}`}>{l.scoreBand}</span>}
        <a href={`tel:+91${l.phone}`} className="shrim-icon-btn" aria-label={`Call ${l.name} on ${l.phone}`} title={l.phone}><Icon name="phone" /></a>
        <a href={waLink(l.phone, greetingMessage(l.name))} className="shrim-icon-btn is-wa" target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${l.name}`}><Icon name="chat" /></a>
      </span>
    </li>
  )
}

function Empty({ icon, text, cta }: { icon: IconName; text: string; cta?: React.ReactNode }) {
  return <p className="shrim-empty"><Icon name={icon} /> <span>{text}</span>{cta}</p>
}

function Kpi({ href, icon, label, value, foot, tone }: { href: string; icon: IconName; label: string; value: React.ReactNode; foot?: React.ReactNode; tone?: 'danger' | 'accent' }) {
  return (
    <Link href={href} className={`shrim-kpi${tone === 'danger' ? ' is-overdue' : tone === 'accent' ? ' is-accent' : ''}`}>
      <span className="shrim-kpi-top"><span className="shrim-kpi-icon"><Icon name={icon} size={18} /></span><span className="shrim-kpi-label">{label}</span><Icon name="arrow" size={14} /></span>
      <b className="shrim-num">{value}</b>
      <span className="shrim-kpi-foot">{foot}</span>
    </Link>
  )
}

/** Numbers + lists. Streams in behind a skeleton so the header renders instantly. */
async function DashBody({ payload }: Pick<ServerProps, 'payload'>) {
  const s = await getDashboardStats(payload)
  const todayIso = istDayStart(s.today).toISOString()
  const tomorrowIso = istDayStart(addDaysIST(s.today, 1)).toISOString()
  const total = s.pipeline.reduce((n, p) => n + p.count, 0)
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0)
  const avg7 = CHANNELS.reduce((n, c) => n + s.bySource[c][7], 0) / 7
  const addLead = <Link href={`${LEADS}/create`} className="shrim-link-btn">Add a lead <Icon name="arrow" size={14} /></Link>

  const newFoot = avg7 > 0
    ? <span className={`shrim-delta ${s.newToday.length >= avg7 ? 'is-up' : 'is-down'}`}><Icon name={s.newToday.length >= avg7 ? 'up' : 'down'} size={14} />vs {avg7.toFixed(1)}/day (7d avg)</span>
    : 'No leads in the last 7 days'

  return (
    <>
      <div className="shrim-kpis">
        <Kpi href={where(['createdAt', 'greater_than_equal', todayIso])} icon="user-plus" label="New leads today" value={s.newToday.length} foot={newFoot} />
        <Kpi href={where(['nextFollowUp', 'greater_than_equal', todayIso], ['nextFollowUp', 'less_than', tomorrowIso], OPEN)} icon="calendar" label="Follow-ups today"
          value={s.dueToday.length} foot={s.dueToday.length ? `${s.dueToday.length} to call today` : 'Nothing scheduled'} />
        <Kpi href={where(['nextFollowUp', 'less_than', todayIso], OPEN)} icon="alarm" label="Overdue follow-ups" value={s.overdue.length}
          tone={s.overdue.length ? 'danger' : undefined} foot={s.overdue.length ? `Oldest ${s.overdue[0].daysLate} day${s.overdue[0].daysLate > 1 ? 's' : ''} late` : 'All caught up'} />
        <Kpi href={where(['status', 'equals', 'won'])} icon="rupee" label="Won this month" tone={s.wonCount ? 'accent' : undefined}
          value={s.wonValue ? formatMoney(s.wonValue, 'en') : '₹0'} foot={`${s.wonCount} deal${s.wonCount === 1 ? '' : 's'} closed`} />
      </div>

      <div className="shrim-main">
        <AttentionTabs tabs={[
          { key: 'overdue', label: 'Overdue', count: s.overdue.length, tone: 'danger', content: s.overdue.length
            ? <ul className="shrim-list" aria-label="Overdue follow-ups">{s.overdue.map((l) => <Row key={l.id} l={l} tone="danger" note={`${l.daysLate} day${l.daysLate > 1 ? 's' : ''} late`} />)}</ul>
            : <Empty icon="check" text="Nothing overdue. You’re all caught up." /> },
          { key: 'today', label: 'Follow-ups today', count: s.dueToday.length, content: s.dueToday.length
            ? <ul className="shrim-list" aria-label="Follow-ups today">{s.dueToday.map((l) => <Row key={l.id} l={l} />)}</ul>
            : <Empty icon="calendar" text="No follow-ups due today." cta={<Link href={LEADS} className="shrim-link-btn">All leads <Icon name="arrow" size={14} /></Link>} /> },
          { key: 'new', label: 'New, not called', count: s.waiting.length, content: s.waiting.length
            ? <ul className="shrim-list" aria-label="New leads waiting for a first call">{s.waiting.map((l) => <Row key={l.id} l={l} />)}</ul>
            : <Empty icon="inbox" text="Every new lead has had a first call." cta={addLead} /> },
        ]} />

        <section className="shrim-card shrim-pipe" aria-labelledby="shrim-pipe-h">
          <header className="shrim-card-head">
            <h2 id="shrim-pipe-h">Pipeline</h2>
            <span className="shrim-muted shrim-num">{total} lead{total === 1 ? '' : 's'}</span>
          </header>
          {total === 0 ? <Empty icon="funnel" text="No leads in the pipeline yet." cta={addLead} /> : (
            <>
              <div className="shrim-stack" aria-hidden="true">
                {s.pipeline.filter((p) => p.count).map((p) => <i key={p.status} data-stage={p.status} style={{ flexGrow: p.count }} title={`${STATUS_LABEL[p.status]}: ${p.count}`} />)}
              </div>
              <ul className="shrim-pipeline">
                {s.pipeline.map((p) => (
                  <li key={p.status} className={p.count ? undefined : 'is-zero'}>
                    <Link href={where(['status', 'equals', p.status])}>
                      <span className="shrim-dot" data-stage={p.status} aria-hidden="true" />
                      <span className="shrim-stage">{STATUS_LABEL[p.status]}</span>
                      <b className="shrim-num">{p.count}</b>
                      <span className="shrim-pct shrim-num">{pct(p.count)}%</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <SourceTable rows={CHANNELS.map((c) => ({ key: c, label: CHANNEL_LABEL[c], counts: s.bySource[c] }))} />
      </div>
    </>
  )
}

/** Custom admin home: what needs attention today, the pipeline, and where leads come from. */
export default function Dashboard({ payload, user }: ServerProps) {
  const isAdmin = user?.role === 'admin'
  const today = todayIST()
  const hour = istParts().hour
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const u = user as { name?: string | null; email?: string } | null | undefined
  const name = (u?.name || u?.email?.split('@')[0] || '').trim().split(/\s+/)[0]

  return (
    <div className="shrim-dash gutter--left gutter--right">
      <div className="shrim-wrap">
        <header className="shrim-head">
          <div>
            <h1>{greet}{name ? `, ${name}` : ''}</h1>
            <p className="shrim-muted">{new Date(`${today}T12:00:00+05:30`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="shrim-quick" role="group" aria-label="Quick actions">
            <Link href={`${LEADS}/create`} className="shrim-btn shrim-btn-primary" title="Add a lead from a phone call or walk-in"><Icon name="plus" />Add lead</Link>
            {isAdmin && <Link href="/admin/collections/projects/create" className="shrim-btn shrim-btn-ghost"><Icon name="folder" />Add project</Link>}
            <Link href={LEADS} className="shrim-btn shrim-btn-ghost"><Icon name="users" />All leads</Link>
            {isAdmin && <SendDigestButton />}
          </div>
        </header>

        <Suspense fallback={null}><PlaceholderWarning payload={payload} user={user} /></Suspense>
        <Suspense fallback={<DashSkeleton />}><DashBody payload={payload} /></Suspense>
      </div>
    </div>
  )
}
