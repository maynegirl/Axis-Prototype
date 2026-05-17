import { Link } from 'react-router-dom'

function AppMockup() {
  return (
    <div className="app-mockup">
      <div className="mockup-bar">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="mockup-logo">AXIS</div>
          <span className="mockup-title-txt">ARIA</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ADE80' }} />
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 9 }}>Live</span>
        </div>
      </div>
      <div className="mockup-nav">
        <div className="mockup-tab active">Pre-call</div>
        <div className="mockup-tab">In-call</div>
        <div className="mockup-tab">Recovery</div>
      </div>
      <div className="mockup-body">
        <div className="mockup-digest">
          <div className="mockup-digest-title">Morning Digest — 8 customers today</div>
          <div className="mockup-digest-sub">AI has prioritised your call list</div>
        </div>
        {[
          { icon: 'ti-alert-triangle', color: '#97144D', bg: 'var(--ax-red-light)',
            name: 'Ramesh Sharma · Home Loan', sub: 'High risk · Hindi script ready' },
          { icon: 'ti-credit-card',  color: '#C96A00', bg: '#FFF3E0',
            name: 'Priya Gupta · Personal Loan', sub: 'Likely digital · Best 5–7 PM' },
        ].map(c => (
          <div className="mockup-card" key={c.name}>
            <div className="mockup-icon" style={{ background: c.bg }}>
              <i className={`ti ${c.icon}`} style={{ color: c.color, fontSize: 12 }} />
            </div>
            <div>
              <div className="mockup-card-name">{c.name}</div>
              <div className="mockup-card-sub">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const features = [
  { tag: 'Pre-call', icon: 'ti-sun', title: 'Morning Intelligence Digest',
    desc: 'AI ranks today\'s call list by risk and propensity. Each customer gets a personalised script in their language.' },
  { tag: 'In-call', icon: 'ti-headset', title: 'Real-time LOS Assistance',
    desc: 'ARIA listens to the conversation in real time and auto-suggests the right fields, documents, and next steps in the LOS.' },
  { tag: 'Recovery', icon: 'ti-tool', title: 'System Error Resolution',
    desc: 'When upstream services fail (UIDAI, NPCI, Bureau), ARIA instantly diagnoses the issue, explains it to the customer, and provides workarounds.' },
  { tag: 'Manager', icon: 'ti-users', title: 'Team Performance Visibility',
    desc: 'Managers see real-time activity across their RMs — who needs coaching and where collections are lagging.' },
  { tag: 'Supervisor', icon: 'ti-chart-bar', title: 'Portfolio Risk Monitoring',
    desc: 'Supervisors track roll-forward risk, conversion trends, and digital adoption across clusters.' },
  { tag: 'Org Level', icon: 'ti-building-bank', title: 'National AI Analytics',
    desc: 'Bank-wide activity movement, model performance tracking, and published AI analyses for leadership.' },
]

const hierarchy = [
  { role: 'Relationship Manager', desc: 'Real-time scripts, LOS assist, error recovery', icon: 'ti-device-mobile', hl: true },
  { role: 'RM Manager',          desc: 'Team activity, alerts, AI coaching nudges',      icon: 'ti-users' },
  { role: 'Supervisor',          desc: 'Cluster portfolio, risk monitoring, trends',      icon: 'ti-chart-bar' },
  { role: 'National Org',        desc: 'Bank-wide analytics & published analyses',        icon: 'ti-building-bank' },
]

const impact = [
  { num: '35%',   lbl: 'higher conversion on AI-scripted calls' },
  { num: '₹2.3Cr', lbl: 'daily collections tracked nationally' },
  { num: '158',   lbl: 'active RMs on the platform today' },
  { num: '64%',   lbl: 'digital collection adoption rate' },
]

export default function Landing() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-pulse" />
            Now live across Axis Bank collections
          </div>

          <h1 className="hero-title">
            The AI that <em>never</em><br />
            leaves your<br />
            RM's side
          </h1>

          <p className="hero-subtitle">
            ARIA — Axis Relationship Intelligence Assistant — is creditX's AI purpose-built
            for Axis Bank RMs. Real-time intelligence before, during, and after every customer interaction.
          </p>

          <div className="hero-ctas">
            <Link to="/manager" className="btn-hero-primary">
              <i className="ti ti-arrow-right" /> Explore dashboards
            </Link>
            <button className="btn-hero-secondary">
              <i className="ti ti-play" /> Watch demo
            </button>
          </div>

          <div className="hero-stats">
            {[
              { num: '35%',  lbl: 'Higher conversion' },
              { num: '2.4×', lbl: 'Faster onboarding' },
              { num: '158',  lbl: 'Active RMs today' },
            ].map(s => (
              <div key={s.lbl}>
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <AppMockup />
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="section-eyebrow">Platform capabilities</div>
        <h2 className="section-title">Built for every moment<br />of the RM's day</h2>
        <p className="section-sub">
          From morning briefing to real-time in-call guidance and instant recovery support
          — ARIA covers the full collections workflow, end to end.
        </p>
        <div className="feature-grid">
          {features.map(f => (
            <div className="feature-card" key={f.tag}>
              <div className="feature-icon">
                <i className={`ti ${f.icon}`} style={{ color: 'var(--ax-red)', fontSize: 20 }} />
              </div>
              <div className="feature-tag">{f.tag}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HIERARCHY */}
      <section className="section dark" style={{ textAlign: 'center' }}>
        <div className="section-eyebrow">Platform hierarchy</div>
        <h2 className="section-title">One AI, four lenses</h2>
        <p className="section-sub">
          Every role in the collections hierarchy gets a purpose-built view — from the RM
          on the ground to the national leadership team.
        </p>
        <div className="hierarchy-flow">
          {hierarchy.map((h, i) => (
            <>
              <div className={`hier-level${h.hl ? ' hl' : ''}`} key={h.role}>
                <div className="hier-icon">
                  <i className={`ti ${h.icon}`} style={{ color: h.hl ? '#fff' : 'rgba(255,255,255,0.55)', fontSize: 20 }} />
                </div>
                <div className="hier-role">{h.role}</div>
                <div className="hier-desc">{h.desc}</div>
              </div>
              {i < hierarchy.length - 1 && (
                <div className="hier-arrow" key={`arrow-${i}`}>
                  <i className="ti ti-chevron-right" />
                </div>
              )}
            </>
          ))}
        </div>
      </section>

      {/* IMPACT */}
      <section className="section red" style={{ padding: '64px 80px' }}>
        <div className="impact-grid">
          {impact.map(im => (
            <div key={im.num}>
              <div className="impact-num">{im.num}</div>
              <div className="impact-lbl">{im.lbl}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="page-footer">
        © 2026 creditX · ARIA · Axis Bank Internal Platform · Not for public distribution
      </div>
    </>
  )
}
