import { Bar } from 'react-chartjs-2'

const RMS = [
  { init: 'AS', name: 'Anjali Singh',  type: 'Home Loan',     calls: '4/5', conv: 2, coll: '₹65K',  prog: 80,  status: 'good',      avatarBg: 'var(--ax-red-light)', avatarClr: 'var(--ax-red)' },
  { init: 'DR', name: 'Deepak Rao',    type: 'Personal Loan', calls: '2/5', conv: 0, coll: '₹0',    prog: 40,  status: 'attention',  avatarBg: '#FFEBEE',            avatarClr: '#C62828' },
  { init: 'MP', name: 'Meera Patel',   type: 'Business Loan', calls: '5/5', conv: 3, coll: '₹1.2L', prog: 100, status: 'excellent',  avatarBg: '#E8F5E9',            avatarClr: 'var(--ax-green)' },
  { init: 'SK', name: 'Suresh Kumar',  type: 'Home Loan',     calls: '3/4', conv: 1, coll: '₹42K',  prog: 75,  status: 'on-track',   avatarBg: 'var(--ax-red-light)', avatarClr: 'var(--ax-red)' },
  { init: 'PS', name: 'Priti Sharma',  type: 'Personal Loan', calls: '1/3', conv: 0, coll: '₹15K',  prog: 33,  status: 'slow',       avatarBg: '#FFF3E0',            avatarClr: 'var(--ax-amber)' },
  { init: 'RM', name: 'Rohan Menon',   type: 'Business Loan', calls: '4/4', conv: 1, coll: '₹78K',  prog: 100, status: 'on-track',   avatarBg: 'var(--ax-red-light)', avatarClr: 'var(--ax-red)' },
  { init: 'KR', name: 'Kavya Reddy',   type: 'Home Loan',     calls: '3/4', conv: 2, coll: '₹92K',  prog: 75,  status: 'good',       avatarBg: '#E8F5E9',            avatarClr: 'var(--ax-green)' },
  { init: 'AJ', name: 'Amit Joshi',    type: 'Personal Loan', calls: '0/3', conv: 0, coll: '—',     prog: 0,   status: 'not-started',avatarBg: 'var(--ax-gray)',     avatarClr: 'var(--ax-muted)' },
]

const STATUS_CHIP = {
  good:        { cls: 'chip-green',  label: 'Good' },
  excellent:   { cls: 'chip-green',  label: 'Excellent' },
  'on-track':  { cls: 'chip-green',  label: 'On track' },
  attention:   { cls: 'chip-red',    label: '⚠ Attention' },
  slow:        { cls: 'chip-amber',  label: 'Slow start' },
  'not-started': { cls: 'chip-red', label: '⚠ Not started' },
}

const PROG_COLORS = {
  good: 'var(--ax-green)', excellent: 'var(--ax-green)', 'on-track': 'var(--ax-amber)',
  attention: '#C62828', slow: 'var(--ax-amber)', 'not-started': '#E0E0E0',
}

const CHART_DATA = {
  labels: ['Anjali', 'Deepak', 'Meera', 'Suresh', 'Priti', 'Rohan', 'Kavya', 'Amit'],
  datasets: [{
    label: 'Collections (₹K)',
    data: [65, 0, 120, 42, 15, 78, 92, 0],
    backgroundColor: ['#1A8754','#FFEBEE','#1A8754','#C96A00','#C96A00','#1A8754','#1A8754','#E0E0E0'],
    borderRadius: 4,
    borderSkipped: false,
  }],
}

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font: { family: 'Plus Jakarta Sans', size: 10 }, color: '#6B6B80' } },
    y: { grid: { color: '#f0f0f2' }, ticks: { font: { family: 'Plus Jakarta Sans', size: 10 }, color: '#6B6B80' } },
  },
}

const INSIGHTS = [
  { tag: 'Action needed', text: 'Deepak Rao has 0 conversions after 2 calls. His queue has 68% propensity — check AI script usage.' },
  { tag: 'Opportunity',   text: 'Meera Patel has 100% call completion and 94% AI script acceptance. Share her approach in team huddle.' },
  { tag: 'Alert',         text: "Amit Joshi hasn't started. 3 customers in his queue are at roll-forward risk — consider reassigning 2." },
]

export default function ManagerDashboard() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="db-header">
        <div>
          <div className="role-pill"><i className="ti ti-users" />Manager View</div>
          <div className="db-heading">Good morning, Rahul</div>
          <div className="db-sub">Mumbai West Cluster · 8 RMs · Friday, 16 May 2026</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--ax-muted)' }}>Last updated</div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>9:42 AM</div>
          <div className="live-badge" style={{ justifyContent: 'flex-end' }}>
            <div className="live-dot" /> Live data
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="stats-row">
        {[
          { label: 'Calls Today', value: <>18 <span style={{ fontSize: 16, color: 'var(--ax-muted)' }}>/24</span></>, sub: '75% completion rate' },
          { label: 'Conversions', value: '7', sub: '↑ 3 vs yesterday', subCls: 'stat-up' },
          { label: 'Collections', value: '₹4.2L', sub: 'Target: ₹6.5L', accent: true },
          { label: 'Alerts', value: <span style={{ color: '#C62828' }}>2</span>, sub: '2 RMs need attention', subCls: 'stat-dn' },
        ].map((s, i) => (
          <div key={i} className={`stat-card${s.accent ? ' accent' : ''}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-sub${s.subCls ? ' ' + s.subCls : ''}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Main grid: table (2fr) + side panel (1fr) */}
      <div className="g31">
        {/* RM Table */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <i className="ti ti-users" style={{ color: 'var(--ax-red)' }} /> RM Team Activity
            </div>
            <div className="card-meta">8 RMs · Today</div>
          </div>
          <div className="rm-table-scroll">
          <table className="rm-table">
            <thead>
              <tr>
                <th>RM</th><th>Calls</th><th>Conv.</th><th>Collection</th><th>Progress</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {RMS.map(rm => {
                const { cls, label } = STATUS_CHIP[rm.status]
                return (
                  <tr key={rm.init}>
                    <td>
                      <div className="rm-cell">
                        <div className="rm-avatar" style={{ background: rm.avatarBg, color: rm.avatarClr }}>
                          {rm.init}
                        </div>
                        <div>
                          <div className="rm-name">{rm.name}</div>
                          <div className="rm-type">{rm.type}</div>
                        </div>
                      </div>
                    </td>
                    <td>{rm.calls}</td>
                    <td>{rm.conv}</td>
                    <td>{rm.coll}</td>
                    <td>
                      <div className="prog-bar">
                        <div className="prog-fill" style={{ width: `${rm.prog}%`, background: PROG_COLORS[rm.status] }} />
                      </div>
                    </td>
                    <td><span className={`chip ${cls}`}>{label}</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          </div>
        </div>

        {/* Side panel */}
        <div className="col">
          {/* AI Insights */}
          <div className="insights">
            <div className="insights-hd">
              <div className="insights-avatar">
                <i className="ti ti-robot" style={{ color: '#fff', fontSize: 15 }} />
              </div>
              <div>
                <div className="insights-name">ARIA · Manager Digest</div>
                <div className="insights-sub">Generated 9:30 AM · Axis Relationship Intelligence</div>
              </div>
            </div>
            {INSIGHTS.map(ins => (
              <div className="insight-item" key={ins.tag}>
                <div className="insight-tag">{ins.tag}</div>
                <div>{ins.text}</div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">
                <i className="ti ti-chart-bar" style={{ color: 'var(--ax-red)' }} /> Collections by RM
              </div>
            </div>
            <div className="chart-wrap">
              <div className="chart-box sm">
                <Bar data={CHART_DATA} options={CHART_OPTS} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
