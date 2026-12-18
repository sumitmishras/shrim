'use client'
import { useId, useRef, useState } from 'react'

export type Tab = { key: string; label: string; count: number; tone?: 'danger'; content: React.ReactNode }

/** Overdue / Today / New as one card with accessible tabs (arrow keys move between tabs). */
export default function AttentionTabs({ tabs }: { tabs: Tab[] }) {
  const id = useId()
  const [active, setActive] = useState(() => (tabs.find((t) => t.count > 0) ?? tabs[0]).key)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null
    if (n === null) return
    e.preventDefault()
    const next = (n + tabs.length) % tabs.length
    setActive(tabs[next].key); refs.current[next]?.focus()
  }

  return (
    <section className="shrim-card shrim-attention" aria-labelledby={`${id}-h`}>
      <header className="shrim-card-head">
        <h2 id={`${id}-h`}>Needs attention</h2>
      </header>
      <div className="shrim-tabs" role="tablist" aria-label="Lead lists">
        {tabs.map((t, i) => (
          <button
            key={t.key} ref={(el) => { refs.current[i] = el }} type="button" role="tab" id={`${id}-t-${t.key}`} aria-controls={`${id}-p-${t.key}`}
            aria-selected={active === t.key} tabIndex={active === t.key ? 0 : -1} onClick={() => setActive(t.key)} onKeyDown={(e) => onKey(e, i)}
            className="shrim-tab"
          >
            {t.label}
            <span className={`shrim-count${t.tone === 'danger' && t.count > 0 ? ' is-danger' : ''}`}>{t.count}</span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.key} role="tabpanel" id={`${id}-p-${t.key}`} aria-labelledby={`${id}-t-${t.key}`} hidden={active !== t.key} className="shrim-tabpanel">
          {t.content}
        </div>
      ))}
    </section>
  )
}
