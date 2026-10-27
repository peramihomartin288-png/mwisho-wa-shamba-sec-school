import { Link } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <button className="close-btn" onClick={toggleSidebar}>✕</button>
        <img src="/logo.png" alt="Logo" className="sidebar-logo" />
        <h2>Mwisho wa Shamba</h2>
      </div>
      
      <ul className="sidebar-menu">
        <li><Link to="/" onClick={toggleSidebar}>Nyumbani</Link></li>
        <li><Link to="/kuhusu" onClick={toggleSidebar}>Kuhusu Sisi</Link></li>
        <li><Link to="/walimu" onClick={toggleSidebar}>Walimu</Link></li>
        <li><Link to="/matokeo" onClick={toggleSidebar}>Matokeo</Link></li>
        <li><Link to="/maktaba" onClick={toggleSidebar}>Maktaba</Link></li>
        <li><Link to="/mawasiliano" onClick={toggleSidebar}>Mawasiliano</Link></li>
      </ul>

      <div className="sidebar-footer">
        <Link to="/ingia" className="login-btn" onClick={toggleSidebar}>
          Ingia (Walimu)
        </Link>
      </div>
    </div>
  );
}
