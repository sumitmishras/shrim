/** Placeholder shown while dashboard numbers stream in. */
export default function DashSkeleton() {
  return (
    <div className="shrim-skeleton" aria-busy="true" aria-label="Loading dashboard">
      <div className="shrim-kpis">{[0, 1, 2, 3].map((i) => <div key={i} className="shrim-kpi shrim-sk" />)}</div>
      <div className="shrim-main">
        <div className="shrim-card shrim-sk shrim-attention" style={{ minHeight: 360 }} />
        <div className="shrim-card shrim-sk shrim-pipe" style={{ minHeight: 360 }} />
        <div className="shrim-card shrim-sk shrim-sources" style={{ minHeight: 220 }} />
      </div>
    </div>
  )
}
