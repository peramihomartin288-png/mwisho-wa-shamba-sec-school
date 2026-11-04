import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './Home.css';

const getVideoEmbedUrl = (url = '') => {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) return 'https://www.youtube.com/embed/' + parsed.pathname.slice(1);
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v') || parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1];
      return id ? 'https://www.youtube.com/embed/' + id : null;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      return id ? 'https://player.vimeo.com/video/' + id : null;
    }
  } catch { return null; }
  return null;
};
const isVideoUrl = (url = '') => /\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(url) || !!getVideoEmbedUrl(url);
const isImageUrl = (url = '') => {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.toLowerCase();
    const host = parsed.hostname.toLowerCase();
    return /\.(png|jpe?g|gif|webp|avif|svg|bmp|tiff?)$/i.test(path)
      || /(^|\.)(images?|img|cdn|media|assets|ucarecdn|cloudinary|imgix|imagekit)(\.|$)/i.test(host)
      || /\/(images?|image|uploads?)(\/|$)/i.test(path)
      || ['format','fm','fit','w','width','h','height'].some(key => parsed.searchParams.has(key));
  } catch { return false; }
};
const MediaPreview = ({ url, title = 'Media' }) => {
  if (!url) return null;
  const embedUrl = getVideoEmbedUrl(url);
  if (embedUrl) return <div className="media-frame" style={{ width: "100%", aspectRatio: "16 / 9", marginTop: "12px" }}><iframe style={{ width: "100%", height: "100%", border: 0, borderRadius: "12px" }} src={embedUrl} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
  if (isVideoUrl(url)) return <div className="media-frame" style={{ width: "100%", aspectRatio: "16 / 9", marginTop: "12px" }}><video style={{ width: "100%", maxHeight: "420px", borderRadius: "12px", background: "#000" }} src={url} controls playsInline preload="metadata">Browser yako haiwezi kucheza video hii.</video></div>;
  if (isImageUrl(url)) return <a href={url} target="_blank" rel="noreferrer"><img className="media-image" style={{ display: "block", width: "100%", height: "auto", maxHeight: "none", objectFit: "contain", objectPosition: "center", borderRadius: "12px", background: "#f1f5f9" }} src={url} alt={title} loading="lazy" /></a>;
  return <a href={url} target="_blank" rel="noreferrer">Fungua kiambatisho</a>;
};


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
          <h1>{settings ? settings.school_name : 'Karibu Mwisho wa Shamba Secondary School'}</h1>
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
                {ann.attachment_url && <MediaPreview url={ann.attachment_url} title={ann.title} />}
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
                {evt.image_url && <MediaPreview url={evt.image_url} title={evt.title} />}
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
