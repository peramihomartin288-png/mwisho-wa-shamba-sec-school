import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ toggleSidebar, showMenu = true }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dateString = currentTime.toLocaleDateString('sw-TZ', { day: 'numeric', month: 'short', year: 'numeric' });
  const timeString = currentTime.toLocaleTimeString('sw-TZ', { hour: '2-digit', minute: '2-digit' });

  return (
    <nav className={`navbar ${!showMenu ? 'navbar-results-view' : ''}`}>
      <div className="navbar-left">
        {showMenu && <button className="menu-btn" onClick={toggleSidebar}>☰</button>}
        <img src="/logo.png" alt="Logo" className="navbar-logo" />
        <h1 className="navbar-title">Mwisho wa Shamba Secondary School</h1>
      </div>
      
      <div className="navbar-right">
        <span className="date-time">{dateString} | {timeString}</span>
      </div>
    </nav>
  );
}
