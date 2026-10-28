import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './Home.css';

function Home() {
  const [settings, setSettings] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true); // Skeleton state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: settingsData } = await supabase.from('settings').select('*').limit(1).single();
        if (settingsData) setSettings(settingsData);

        const { data: annData } = await supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(3);
        if (annData) setAnnouncements(annData);

        const { data: evtData } = await supabase.from('events').select('*').order('event_date', { ascending: false }).limit(3);
        if (evtData) setEvents(evtData);
      } catch (error) {
        console.log("Kosa la Supabase:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="home-container">
        <div className="skeleton skeleton-hero"></div>
        <div className="quick-links">
          <div className="skeleton skeleton-quick"></div>
          <div className="skeleton skeleton-quick"></div>
          <div className="skeleton skeleton-quick"></div>
          <div className="skeleton skeleton-quick"></div>
        </div>
        <div className="section">
          <div className="skeleton skeleton-title"></div>
          <div className="grid">
            <div className="skeleton skeleton-card"></div>
            <div className="skeleton skeleton-card"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>{settings ? settings.school_name : 'Karibu Mwisho wa Shamba sec school'}</h1>
          <p className="motto">{settings ? settings.motto : 'Strive For Excel'}</p>
          <p className="about-short">{settings ? settings.about_short : 'Shule yetu inajivunia kutoa elimu bora kwa wanafunzi wetu.'}</p>
        </div>
      </div>

      {/* VITUFE VYA HARAKA */}
      <div className="quick-links">
        <a href="/matokeo" className="quick-card">
          <span className="icon">📊</span>
          <h3>Matokeo</h3>
        </a>
        <a href="/maktaba" className="quick-card">
          <span className="icon">📚</span>
          <h3>Maktaba</h3>
        </a>
        <a href="/walimu" className="quick-card">
          <span className="icon">👨‍🏫</span>
          <h3>Walimu</h3>
        </a>
        <a href="/mawasiliano" className="quick-card">
          <span className="icon">📞</span>
          <h3>Mawasiliano</h3>
        </a>
      </div>

      {/* MATANGAZO */}
      <div className="section">
        <div className="section-header">
          <h2>Matangazo ya Hivi Punde</h2>
        </div>
        {announcements.length === 0 ? (
          <p className="empty-msg">Hakuna matangazo kwa sasa.</p>
        ) : (
          <div className="grid">
            {announcements.map((ann) => (
              <div key={ann.id} className="card">
                <h3>{ann.title}</h3>
                <p>{ann.content}</p>
                <small className="date-text">{new Date(ann.created_at).toLocaleDateString('sw-TZ')}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MATUKIO */}
      <div className="section">
        <div className="section-header">
          <h2>Matukio ya Shule</h2>
        </div>
        {events.length === 0 ? (
          <p className="empty-msg">Hakuna matukio kwa sasa.</p>
        ) : (
          <div className="grid">
            {events.map((evt) => (
              <div key={evt.id} className="card">
                <h3>{evt.title}</h3>
                <p>{evt.description}</p>
                <small className="date-text">Tarehe: {evt.event_date}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
