import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/',            label: 'Home',            short: 'Home',    icon: 'ti-home' },
  { to: '/manager',    label: 'Manager View',    short: 'Manager', icon: 'ti-users' },
  { to: '/supervisor', label: 'Supervisor View', short: 'Supvr',   icon: 'ti-chart-bar' },
  { to: '/org',        label: 'Org Level',       short: 'Org',     icon: 'ti-building-bank' },
]

export default function Nav() {
  return (
    <nav className="top-nav">
      <Link to="/" className="nav-brand">
        <div className="nav-axis-logo">AXIS</div>
        <div className="nav-product-name">
          ARIA <span>by creditX</span>
        </div>
      </Link>

      <div className="nav-items">
        {links.map(({ to, label, short, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <i className={`ti ${icon}`} />
            <span className="nav-label-full">{label}</span>
            <span className="nav-label-short">{short}</span>
          </NavLink>
        ))}
      </div>

      <div className="nav-badge">
        <i className="ti ti-sparkles" style={{ fontSize: 11 }} />
        <span className="nav-badge-text">Axis Relationship Intelligence Assistant</span>
      </div>
    </nav>
  )
}
