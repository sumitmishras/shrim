'use client'
import { useState, useSyncExternalStore } from 'react'
import Icon from './Icon'

const KEY = 'shrim:launch-banner-dismissed'
const EVENT = 'shrim:launch-banner'
const MAX = 15

const subscribe = (cb: () => void) => { window.addEventListener(EVENT, cb); return () => window.removeEventListener(EVENT, cb) }
const readDismissed = () => { try { return sessionStorage.getItem(KEY) } catch { return null } }

/**
 * Slim launch-readiness banner: one line, expandable list, dismissed for this browser session.
 * `demo` = content from `npm run samples:publish`; `placeholders` = PLACEHOLDER / [SAMPLE / UPDATE BEFORE LAUNCH text.
 */
export default function LaunchBanner({ placeholders, demo }: { placeholders: string[]; demo: string[] }) {
  // Keyed on the counts, so the banner comes back when something new needs attention.
  const key = `${demo.length}:${placeholders.length}`
  const dismissed = useSyncExternalStore(subscribe, readDismissed, () => null)
  const [closed, setClosed] = useState(false) // also closes when sessionStorage is blocked
  const [open, setOpen] = useState(false)
  if (closed || dismissed === key) return null

  const dismiss = () => {
    setClosed(true)
    try { sessionStorage.setItem(KEY, key) } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT))
  }
  const n = (x: number, one: string, many: string) => `${x} ${x === 1 ? one : many}`

  return (
    <div className="shrim-banner" role="region" aria-label="Launch readiness">
      <div className="shrim-banner-row">
        <Icon name="alert" />
        <p>
          {demo.length > 0
            ? <><strong>Demo content is live</strong> – {n(demo.length, 'thing', 'things')} to replace before launch{placeholders.length > 0 && `, plus ${n(placeholders.length, 'placeholder', 'placeholders')}`}</>
            : <><strong>{n(placeholders.length, 'item', 'items')}</strong> still {placeholders.length === 1 ? 'has' : 'have'} placeholder content</>}
        </p>
        <button type="button" className="shrim-link-btn" aria-expanded={open} aria-controls="shrim-banner-list" onClick={() => setOpen(!open)}>
          {open ? 'Hide' : 'Show'} <Icon name="chevron" size={14} />
        </button>
        <button type="button" className="shrim-icon-btn" aria-label="Dismiss for this session" onClick={dismiss}><Icon name="x" /></button>
      </div>
      {open && (
        <div id="shrim-banner-list" className="shrim-banner-list">
          {demo.length > 0 && (
            <>
              <p className="shrim-banner-sub">Demo content (all invented). To remove all of it at once, run <code>npm run samples:unpublish</code>.</p>
              <ul>{demo.map((h) => <li key={h}>{h}</li>)}</ul>
            </>
          )}
          {placeholders.length > 0 && (
            <>
              {demo.length > 0 && <p className="shrim-banner-sub">Placeholder text</p>}
              <ul>
                {placeholders.slice(0, MAX).map((h) => <li key={h}>{h}</li>)}
                {placeholders.length > MAX && <li>…and {placeholders.length - MAX} more</li>}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}
