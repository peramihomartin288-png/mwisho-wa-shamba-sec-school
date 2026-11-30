import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ toggleSidebar, showMenu = true }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateString = currentTime.toLocaleDateString('sw-TZ', { day: 'numeric', month: 'short', year: 'numeric' });
  const timeString = currentTime.toLocaleTimeString('sw-TZ', { hour: '2-digit', minute: '2-digit' });

  return (
    <nav className={'navbar ' + (!showMenu ? 'navbar-results-view' : '')} aria-label="Upau mkuu wa tovuti">
      <div className="navbar-left">
        {showMenu && <button className="menu-btn" type="button" onClick={toggleSidebar} aria-label="Fungua menyu"><span /><span /><span /></button>}
        <a className="navbar-brand" href="/" aria-label="Mwisho wa Shamba Secondary School - Nyumbani">
          <img src="/logo.png" alt="" className="navbar-logo" />
          <span className="navbar-title">Mwisho wa Shamba sec school</span>
        </a>
      </div>
      <div className="navbar-right">
        <span className="navbar-live-dot" aria-hidden="true" />
        <div className="navbar-clock"><span className="navbar-date">{dateString}</span><span className="navbar-clock-divider">·</span><time className="date-time">{timeString}</time></div>
      </div>
    </nav>
  );
}
