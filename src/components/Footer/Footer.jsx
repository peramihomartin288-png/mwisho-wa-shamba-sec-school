import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './Footer.css';

export default function Footer() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('settings').select('*').limit(1).single();
      if (data) setSettings(data);
    };
    fetchSettings();
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Nembo, Jina na Kaulimbiu */}
        <div className="footer-brand">
          <img src="/logo.png" alt="Logo" className="footer-logo" />
          <h2>{settings?.school_name || 'Mwisho wa Shamba Secondary School'}</h2>
          <p className="footer-motto">{settings?.motto || 'Strive For Excel'}</p>
        </div>

        {/* Mawasiliano */}
        <div className="footer-contact">
          <h3>MAWASILIANO</h3>
          {settings?.contact_address && <p>📍 {settings.contact_address}</p>}
          {settings?.contact_phone && <p>📞 {settings.contact_phone}</p>}
          {settings?.contact_email && <p>✉️ {settings.contact_email}</p>}
        </div>

        {/* Mfadhili */}
        <div className="footer-sponsor">
          <p><strong>Volunteer Web Developer:</strong></p>
          <p className="sponsor-name">Martin Isaya Peramiho</p>
        </div>
      </div>

      {/* Haki Miliki */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {settings?.school_name || 'Mwisho wa Shamba Secondary School'}. Haki zote zimehifadhiwa.</p>
      </div>
    </footer>
  );
}
