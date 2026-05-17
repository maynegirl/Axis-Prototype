import { Bar, Line } from 'react-chartjs-2'

const font = { family: 'Plus Jakarta Sans', size: 10 }
const color = '#6B6B80'

const MGR_CHART = {
  labels: ['Mumbai West\n(Rahul)', 'Mumbai East\n(Priya)', 'Pune\n(Sanjay)', 'Nasik\n(Vikram)'],
  datasets: [{
    label: 'Collections ₹L',
    data: [4.2, 6.1, 4.8, 3.3],
    backgroundColor: ['#C96A00', '#1A8754', '#1A8754', '#FFCDD2'],
    borderRadius: 6,
    borderSkipped: false,
  }],
}

const TREND_CHART = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Conversion %',
    data: [28, 31, 29, 35, 34, 30, 27],
    borderColor: '#97144D',
    backgroundColor: 'rgba(151,20,77,0.08)',
    tension: 0.4,
    fill: true,
    pointBackgroundColor: '#97144D',
    pointRadius: 4,
  }],
}

const chartOpts = (yFormat) => ({
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font, color } },
    y: { grid: { color: '#f0f0f2' }, ticks: { font, color, callback: yFormat } },
  },
})

const CLUSTERS = [
  { manager: 'Rahul Mehta', loc: 'Mumbai West · 8 RMs · Home + Personal', status: 'attention',
    stats: [{ l: 'Calls completed', v: '18 / 24' }, { l: 'Collections', v: '₹4.2L' }, { l: 'Conversion rate', v: '29%' }, { l: 'AI script usage', v: '78%' }] },
  { manager: 'Priya Nair', loc: 'Mumbai East · 8 RMs · Business + Home', status: 'good',
    stats: [{ l: 'Calls completed', v: '22 / 24' }, { l: 'Collections', v: '₹6.1L' }, { l: 'Conversion rate', v: '38%' }, { l: 'AI script usage', v: '91%' }] },
  { manager: 'Sanjay Kulkarni', loc: 'Pune · 8 RMs · All loan types', status: 'good',
    stats: [{ l: 'Calls completed', v: '19 / 22' }, { l: 'Collections', v: '₹4.8L' }, { l: 'Conversion rate', v: '34%' }, { l: 'AI script usage', v: '85%' }] },
  { manager: 'Vikram Patil', loc: 'Nasik · 8 RMs · Personal + Business', status: 'lagging',
    stats: [{ l: 'Calls completed', v: '14 / 22' }, { l: 'Collections', v: '₹3.3L' }, { l: 'Conversion rate', v: '22%' }, { l: 'AI script usage', v: '61%' }] },
]

const STATUS = {
  good:     { cls: 'chip-green', label: 'On track' },
  attention:{ cls: 'chip-amber', label: 'Attention' },
  lagging:  { cls: 'chip-red',   label: 'Lagging' },
}

const INSIGHTS = [
  { tag: 'Low AI adoption → low conversion',
    text: "Vikram's cluster has only 61% AI script usage — the lowest in the region. Their conversion (22%) is 16 pts below Mumbai East. Recommend a cluster-level AI review." },
  { tag: 'Best practice signal',
    text: "Priya Nair's cluster leads on AI usage (91%) and conversion (38%). A cross-cluster playbook session could lift regional performance by ~12%." },
  { tag: 'Risk escalation',
    text: '12 roll-forward cases this week, up 3 from yesterday. 7 are concentrated in Nasik — all 60–90 DPD. Escalation recommended for 3 highest-value cases.' },
  { tag: 'Digital push opportunity',
    text: 'Region-wide digital collection at 64% vs 70% target. A targeted WhatsApp nudge by managers may help close the gap.' },
]

export default function SupervisorDashboard() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="db-header">
        <div>
          <div className="role-pill"><i className="ti ti-chart-bar" />Supervisor View</div>
          <div className="db-heading">West Region Portfolio</div>
          <div className="db-sub">Deepa Krishnan · 4 Clusters · 32 RMs · Friday, 16 May 2026</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select style={{ border: '0.5px solid var(--ax-border)', borderRadius: 8, padding: '6px 10px', fontSize: 12, fontFamily: 'var(--font-body)', color: 'var(--ax-text)', background: '#fff' }}>
            <option>Today</option><option>This Week</option><option>This Month</option>
          </select>
          <button className="btn btn-primary" style={{ padding: '7px 16px', fontSize: 12 }}>
            Export report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: 'Total Calls Today', value: '142', sub: '↑ 18 vs yesterday', subCls: 'stat-up' },
          { label: 'Portfolio at Risk',  value: '₹18.4L', sub: '↑ ₹2.1L vs last week', subCls: 'stat-dn' },
          { label: 'Digital Collection %', value: '64%', sub: 'Target: 70%', accent: true },
          { label: 'Roll-forward Cases',   value: <span style={{ color: '#C62828' }}>12</span>, sub: '↑ 3 vs yesterday', subCls: 'stat-dn' },
        ].map((s, i) => (
          <div key={i} className={`stat-card${s.accent ? ' accent' : ''}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-sub${s.subCls ? ' ' + s.subCls : ''}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="g2">
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="ti ti-chart-bar" style={{ color: 'var(--ax-red)' }} /> Manager Cluster Performance</div>
            <div className="card-meta">Collections today · ₹L</div>
          </div>
          <div className="chart-wrap"><div className="chart-box"><Bar data={MGR_CHART} options={chartOpts(v => `₹${v}L`)} /></div></div>
        </div>
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="ti ti-trending-up" style={{ color: 'var(--ax-red)' }} /> Weekly Conversion Trend</div>
            <div className="card-meta">Last 7 days</div>
          </div>
          <div className="chart-wrap"><div className="chart-box"><Line data={TREND_CHART} options={chartOpts(v => `${v}%`)} /></div></div>
        </div>
      </div>

      {/* Cluster cards */}
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ax-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>
        Cluster Breakdown
      </div>
      <div className="g2" style={{ marginBottom: 16 }}>
        {CLUSTERS.map(c => {
          const { cls, label } = STATUS[c.status]
          return (
            <div className="cluster-card" key={c.manager}>
              <div className="cluster-hd">
                <div>
                  <div className="cluster-name">{c.manager}</div>
                  <div className="cluster-loc">{c.loc}</div>
                </div>
                <span className={`chip ${cls}`}>{label}</span>
              </div>
              <div className="cluster-stats">
                {c.stats.map(st => (
                  <div className="cluster-stat" key={st.l}>
                    <div className="cluster-stat-lbl">{st.l}</div>
                    <div className="cluster-stat-val">{st.v}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* AI Insights */}
      <div className="insights">
        <div className="insights-hd">
          <div className="insights-avatar"><i className="ti ti-robot" style={{ color: '#fff', fontSize: 15 }} /></div>
          <div>
            <div className="insights-name">ARIA · Supervisor Analysis</div>
            <div className="insights-sub">Axis Relationship Intelligence · Updated 9:45 AM</div>
          </div>
        </div>
        <div className="g2" style={{ marginBottom: 0 }}>
          {INSIGHTS.map(ins => (
            <div className="insight-item" key={ins.tag}>
              <div className="insight-tag">{ins.tag}</div>
              <div>{ins.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-footer" style={{ marginTop: 24, borderRadius: 12 }}>
        © 2026 creditX · Axis Bank Internal Platform · Not for public distribution
      </div>
    </div>
  )
}
