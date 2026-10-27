import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './About.css';

function About() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('settings').select('*').limit(1).single();
      if (data) setSettings(data);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  if (loading) {
    return (
      <div className="about-container">
        <div className="skeleton skeleton-hero"></div>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-card"></div>
      </div>
    );
  }

  return (
    <div className="about-container">
      <div className="about-header">
        <h1>Kuhusu Tovuti Yetu</h1>
      </div>

      {/* Maelezo ya Tovuti */}
      <div className="about-section">
        <p>{settings?.about_short}</p>
      </div>

      {/* Ujumbe wa Mkuu wa Shule */}
      <div className="about-section headmaster-section">
        <div className="headmaster-image">
          {settings?.headmaster_image ? (
            <img src={settings.headmaster_image} alt="Mkuu wa Shule" />
          ) : (
            <div className="placeholder-img">Picha</div>
          )}
        </div>
        <div className="headmaster-message">
          <h2>Ujumbe wa Mkuu wa Shule</h2>
          <p><strong>{settings?.headmaster_name}</strong></p>
          <p className="message-text">
            {settings?.headmaster_message || 'Ujumbe wa Mkuu wa shule utawekwa hapa hivi karibuni.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
