'use client'
import { useState } from 'react'
import Icon from './Icon'

type Win = 7 | 30 | 90
const WINDOWS: Win[] = [7, 30, 90]

/** Leads by source with a 7/30/90-day toggle and a bar per row. Zero rows are muted. */
export default function SourceTable({ rows }: { rows: { key: string; label: string; counts: Record<Win, number> }[] }) {
  const [win, setWin] = useState<Win>(30)
  const total = rows.reduce((n, r) => n + r.counts[win], 0)
  const max = Math.max(1, ...rows.map((r) => r.counts[win]))

  return (
    <section className="shrim-card shrim-sources" aria-labelledby="shrim-src-h">
      <header className="shrim-card-head">
        <h2 id="shrim-src-h">Leads by source</h2>
        <div className="shrim-seg" role="group" aria-label="Time window">
          {WINDOWS.map((w) => (
            <button key={w} type="button" aria-pressed={win === w} onClick={() => setWin(w)}>{w}d</button>
          ))}
        </div>
      </header>
      {total === 0 ? (
        <p className="shrim-empty"><Icon name="chart" /> No leads in the last {win} days yet.</p>
      ) : (
        <table className="shrim-src-table">
          <caption className="shrim-sr">Leads per source, last {win} days</caption>
          <thead><tr><th scope="col">Source</th><th scope="col"><span className="shrim-sr">Share</span></th><th scope="col">Leads</th></tr></thead>
          <tbody>
            {rows.map((r) => {
              const n = r.counts[win]
              return (
                <tr key={r.key} className={n ? undefined : 'is-zero'}>
                  <th scope="row">{r.label}</th>
                  <td className="shrim-src-bar"><span className="shrim-bar"><i style={{ width: `${(n / max) * 100}%` }} /></span></td>
                  <td className="shrim-num">{n}<small>{n ? ` · ${Math.round((n / total) * 100)}%` : ''}</small></td>
                </tr>
              )
            })}
          </tbody>
          <tfoot><tr><th scope="row">Total</th><td /><td className="shrim-num">{total}</td></tr></tfoot>
        </table>
      )}
    </section>
  )
}
