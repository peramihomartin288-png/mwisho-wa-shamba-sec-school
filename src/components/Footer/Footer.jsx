import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/">Nyumbani</Link>
        <Link to="/kuhusu">Kuhusu Sisi</Link>
        <Link to="/walimu">Walimu</Link>
        <Link to="/matokeo">Matokeo</Link>
        <Link to="/maktaba">Maktaba</Link>
        <Link to="/mawasiliano">Mawasiliano</Link>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mwisho wa Shamba. Haki zote zimehifadhiwa.</p>
      </div>
    </footer>
  );
}
