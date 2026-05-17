import { Bar, Doughnut } from 'react-chartjs-2'

const font = { family: 'Plus Jakarta Sans', size: 10 }
const textColor = '#6B6B80'

const REGIONAL_CHART = {
  labels: ['Mumbai', 'Delhi', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad'],
  datasets: [
    { label: 'Actual (₹L)', data: [68, 52, 41, 38, 29, 23],
      backgroundColor: '#97144D', borderRadius: 5, borderSkipped: false },
    { label: 'Target (₹L)', data: [80, 65, 55, 50, 40, 35],
      backgroundColor: 'rgba(151,20,77,0.18)', borderRadius: 5, borderSkipped: false },
  ],
}

const ACTIVITY_CHART = {
  labels: ['Phone calls', 'WhatsApp', 'Digital', 'Field visits'],
  datasets: [{
    data: [41, 32, 23, 4],
    backgroundColor: ['#97144D', '#ED1164', '#1A8754', '#C96A00'],
    borderWidth: 0, hoverOffset: 4,
  }],
}

const barOpts = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 10, font, color: textColor } } },
  scales: {
    x: { grid: { display: false }, ticks: { font, color: textColor } },
    y: { grid: { color: '#f0f0f2' }, ticks: { font, color: textColor } },
  },
}

const donutOpts = {
  responsive: true, maintainAspectRatio: false,
  cutout: '70%',
  plugins: { legend: { display: false } },
}

const ACTIVITY_LOG = [
  { time: '09:41', type: 'call',    icon: 'ti-phone',           iconColor: '#1565C0',
    desc: '512 phone calls completed across 6 regions. Highest volume in Mumbai (142 calls).', region: 'National', vol: '512 calls' },
  { time: '09:38', type: 'digital', icon: 'ti-device-mobile',   iconColor: 'var(--ax-green)',
    desc: '287 digital UPI/NEFT collections processed. 18 new first-time digital payers in Delhi.', region: 'All regions', vol: '₹87.4L' },
  { time: '09:30', type: 'ai',      icon: 'ti-sparkles',        iconColor: '#6A1B9A',
    desc: 'AI morning digest delivered to 158 RMs. 94% accessed within 30 min. Script acceptance 82%.', region: 'National', vol: '158 RMs' },
  { time: '09:18', type: 'alert',   icon: 'ti-alert-triangle',  iconColor: 'var(--ax-red)',
    desc: 'UIDAI outage: 23 Aadhaar OTP failures in Mumbai and Pune. Recovery module deployed.', region: 'Mumbai / Pune', vol: '23 RMs' },
  { time: '09:05', type: 'field',   icon: 'ti-map-pin',         iconColor: 'var(--ax-amber)',
    desc: '50 field visits initiated. 14 priority cases flagged for same-day contact in 60–90 DPD band.', region: 'Bangalore', vol: '50 visits' },
  { time: '08:55', type: 'digital', icon: 'ti-brand-whatsapp',  iconColor: 'var(--ax-green)',
    desc: '398 WhatsApp nudges sent. 34% open rate in 15 min. 62 payment links clicked.', region: 'National', vol: '398 msgs' },
  { time: '08:00', type: 'ai',      icon: 'ti-file-analytics',  iconColor: '#6A1B9A',
    desc: 'Weekly roll-forward risk analysis published to all supervisors and national leadership.', region: 'National', vol: '1 report' },
]

const ANALYSES = [
  { type: 'Weekly AI Report', title: 'Roll-forward Risk — May Week 3',
    meta: 'Published 16 May · ARIA Engine · creditX',
    finding: 'Roll-forward cases up 18% WoW, concentrated in Nasik and Kolkata. RMs with <70% AI script usage are 2.3× more likely to see roll-forwards.' },
  { type: 'Model Performance', title: 'AI Script Conversion Uplift — Q1 FY26',
    meta: 'Published 12 May · creditX Analytics',
    finding: 'RMs using AI scripts show 35% higher conversion vs control. Hindi scripts outperform English by 14% in Tier-2 clusters.' },
  { type: 'Adoption Analysis', title: 'Digital Collection Adoption Trends',
    meta: 'Published 9 May · creditX Analytics',
    finding: '64% digital adoption vs 48% pre-AI baseline. WhatsApp-first clusters show 22% higher digital conversion than phone-first clusters.' },
]

const MODEL_METRICS = [
  { lbl: 'Roll-forward Prediction', val: '87%', sub: '↑ Accuracy' },
  { lbl: 'Script Coverage',         val: '100%', sub: 'All queued customers' },
  { lbl: 'Language Models',         val: '3',    sub: 'Hindi · English · Bengali' },
  { lbl: 'Conversion Uplift',       val: '+35%', sub: '↑ vs pre-AI baseline' },
  { lbl: 'LOS Error Resolution',    val: '94%',  sub: '↑ Self-resolution rate' },
]

const ACTIVITY_LEGEND = [
  { color: '#97144D', label: 'Phone calls',    count: '512', pct: '41%' },
  { color: '#ED1164', label: 'WhatsApp nudges', count: '398', pct: '32%' },
  { color: '#1A8754', label: 'Digital collections', count: '287', pct: '23%' },
  { color: '#C96A00', label: 'Field visits',   count: '50',  pct: '4%' },
]

export default function OrgDashboard() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="db-header">
        <div>
          <div className="role-pill"><i className="ti ti-building-bank" />National Org View</div>
          <div className="db-heading">Axis Bank Collections — National</div>
          <div className="db-sub">ARIA Performance Report · 6 Regions · 158 Active RMs · Friday, 16 May 2026</div>
        </div>
        <div style={{ background: 'var(--ax-red-light)', color: 'var(--ax-red)', fontSize: 11, fontWeight: 500, padding: '6px 14px', borderRadius: 7, display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className="ti ti-sparkles" style={{ fontSize: 13 }} />
          AI Analysis Published · Today 8 AM
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        {[
          { label: 'Active RMs',        value: '158',   sub: 'of 164 total' },
          { label: 'Calls Today',        value: '1,247', sub: '↑ 12% vs avg', subCls: 'stat-up' },
          { label: 'Collections Today',  value: '₹2.3Cr', sub: 'Target: ₹3.1Cr · 74%', accent: true },
          { label: 'Overall Conversion', value: '34%',   sub: '↑ 8pts vs pre-AI baseline', subCls: 'stat-up' },
        ].map((s, i) => (
          <div key={i} className={`stat-card${s.accent ? ' accent' : ''}`}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-sub${s.subCls ? ' ' + s.subCls : ''}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="g2">
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="ti ti-map" style={{ color: 'var(--ax-red)' }} /> Regional Collections Breakdown</div>
            <div className="card-meta">Today · ₹ Lakhs</div>
          </div>
          <div className="chart-wrap"><div className="chart-box"><Bar data={REGIONAL_CHART} options={barOpts} /></div></div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="ti ti-activity" style={{ color: 'var(--ax-red)' }} /> Activity Type Distribution</div>
            <div className="card-meta">All channels · Today</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', padding: 16, gap: 20 }}>
            <div style={{ position: 'relative', height: 160, width: 160, flexShrink: 0 }}>
              <Doughnut data={ACTIVITY_CHART} options={donutOpts} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, flex: 1 }}>
              {ACTIVITY_LEGEND.map(a => (
                <div key={a.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: a.color, flexShrink: 0 }} />
                  <div style={{ flex: 1, color: 'var(--ax-muted)' }}>{a.label}</div>
                  <div style={{ fontWeight: 600 }}>{a.count} <span style={{ fontSize: 10, color: 'var(--ax-muted)' }}>{a.pct}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Activity log + Published analyses */}
      <div className="g31">
        {/* Activity log */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><i className="ti ti-list" style={{ color: 'var(--ax-red)' }} /> Daily Activity Movement</div>
            <div className="card-meta" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div className="live-dot" /> Updating live
            </div>
          </div>
          {ACTIVITY_LOG.map((a, i) => (
            <div className="activity-row" key={i}>
              <div className="act-time">{a.time}</div>
              <div className={`act-icon ${a.type}`}>
                <i className={`ti ${a.icon}`} style={{ color: a.iconColor, fontSize: 13 }} />
              </div>
              <div className="act-desc">{a.desc}</div>
              <div className="act-region">{a.region}</div>
              <div className="act-vol">{a.vol}</div>
            </div>
          ))}
        </div>

        {/* Published analyses */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ax-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 10 }}>
            Published Analyses
          </div>
          {ANALYSES.map(a => (
            <div className="analysis-card" key={a.title}>
              <div className="analysis-type">{a.type}</div>
              <div className="analysis-title">{a.title}</div>
              <div className="analysis-meta">{a.meta}</div>
              <div className="analysis-finding">{a.finding}</div>
              <div className="analysis-actions">
                <button className="btn btn-primary">View full report</button>
                <button className="btn btn-ghost">Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model performance strip */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div className="card-title"><i className="ti ti-cpu" style={{ color: 'var(--ax-red)' }} /> AI Model Performance — May 2026</div>
          <div className="card-meta">creditX proprietary models</div>
        </div>
        <div className="model-strip">
          {MODEL_METRICS.map(m => (
            <div className="model-cell" key={m.lbl}>
              <div className="model-lbl">{m.lbl}</div>
              <div className="model-val">{m.val}</div>
              <div className="model-sub">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-footer">
        © 2026 creditX · ARIA · Axis Bank Internal Platform · Not for public distribution
      </div>
    </div>
  )
}
