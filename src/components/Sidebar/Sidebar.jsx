import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const links = [
  { to: '/', label: 'Nyumbani', icon: '⌂', end: true },
  { to: '/kuhusu', label: 'Kuhusu Sisi', icon: '◎' },
  { to: '/walimu', label: 'Walimu', icon: '♙' },
  { to: '/matokeo', label: 'Matokeo', icon: '▤' },
  { to: '/maktaba', label: 'Maktaba', icon: '▣' },
  { to: '/mawasiliano', label: 'Mawasiliano', icon: '✉' },
];

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" aria-label="Funga menyu" onClick={toggleSidebar} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Menyu kuu">
        <div className="sidebar-header">
          <button className="close-btn" onClick={toggleSidebar} aria-label="Funga menyu">✕</button>
          <img src="/logo.png" alt="Nembo ya shule" className="sidebar-logo" />
          <span className="sidebar-school-kicker">TOVUTI RASMI</span>
          <h2>Mwisho wa Shamba</h2>
          <p>Secondary School</p>
        </div>

        <div className="sidebar-menu-label">MENYU KUU</div>
        <nav>
          <ul className="sidebar-menu">
            {links.map(link => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} onClick={() => { if (isOpen) toggleSidebar(); }}>
                  <span className="sidebar-link-icon" aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                  <span className="sidebar-link-arrow" aria-hidden="true">›</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-footer-mark">✦</span>
          <p>Maarifa ni msingi wa maendeleo.</p>
          <small>Mwisho wa Shamba Secondary School</small>
        </div>
      </aside>
    </>
  );
}
