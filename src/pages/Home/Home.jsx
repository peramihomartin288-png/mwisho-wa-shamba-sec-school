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
    <main className="home-container home-refresh">
      <section className="home-hero">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-copy">
          <span className="hero-kicker"><span className="kicker-dot" /> KARIBU SHULENI</span>
          <h1>{settings?.school_name || 'Mwisho wa Shamba Secondary School'}</h1>
          <p className="hero-motto">{settings?.motto || 'Strive For Excellence'}</p>
          <p className="hero-description">{settings?.about_short || 'Tunajenga maarifa, nidhamu na ujuzi kwa ajili ya maisha bora ya baadaye.'}</p>
          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="/kuhusu">Fahamu shule <span aria-hidden="true">↗</span></a>
            <a className="hero-button hero-button-ghost" href="/mawasiliano">Wasiliana nasi</a>
          </div>
        </div>
        <div className="hero-emblem" aria-hidden="true">
          <div className="emblem-ring"><span>MWISHO WA<br />SHAMBA</span><strong>✦</strong><small>SECONDARY SCHOOL</small></div>
          <span className="emblem-caption">ELIMU • NIDHAMU • UBORA</span>
        </div>
        <div className="hero-bottom-line"><span>SHULE YA SEKONDARI</span><span>MOMBO · KOROGWE · TANGA</span></div>
      </section>

      <section className="home-shortcuts" aria-label="Huduma za haraka">
        <a href="/matokeo" className="shortcut-card"><span className="shortcut-icon">▤</span><span><small>ANGALIA</small><strong>Matokeo</strong></span><b>↗</b></a>
        <a href="/maktaba" className="shortcut-card"><span className="shortcut-icon">▣</span><span><small>JIFUNZE</small><strong>Maktaba</strong></span><b>↗</b></a>
        <a href="/walimu" className="shortcut-card"><span className="shortcut-icon">♙</span><span><small>TUTAMBUE</small><strong>Walimu</strong></span><b>↗</b></a>
        <a href="/mawasiliano" className="shortcut-card"><span className="shortcut-icon">⌖</span><span><small>TUPO HAPA</small><strong>Mawasiliano</strong></span><b>↗</b></a>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div><span className="section-eyebrow">TAARIFA ZA SHULE</span><h2>Habari na matangazo</h2><p>Fuatilia taarifa muhimu kutoka shuleni.</p></div>
          <span className="section-mark">01 / TAARIFA</span>
        </div>
        {announcements.length === 0 ? (
          <p className="home-empty">Hakuna matangazo mapya kwa sasa.</p>
        ) : (
          <div className="home-card-grid">
            {announcements.map((ann) => (
              <article key={ann.id} className="home-info-card">
                <div className="info-card-top"><span className="info-tag">TANGAZO</span><span className="info-arrow">↗</span></div>
                <h3>{ann.title}</h3>
                <p>{ann.content}</p>
                {ann.attachment_url && <MediaPreview url={ann.attachment_url} title={ann.title} />}
                <small className="home-date">{new Date(ann.created_at).toLocaleDateString('sw-TZ')}</small>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="home-section events-section">
        <div className="section-heading">
          <div><span className="section-eyebrow">MAISHA YA SHULE</span><h2>Matukio yanayoendelea</h2><p>Matukio na shughuli mbalimbali za shule.</p></div>
          <span className="section-mark">02 / MATUKIO</span>
        </div>
        {events.length === 0 ? (
          <p className="home-empty">Hakuna matukio mapya kwa sasa.</p>
        ) : (
          <div className="home-card-grid">
            {events.map((evt) => (
              <article key={evt.id} className="home-info-card event-card">
                <div className="info-card-top"><span className="info-tag event-tag">TUKIO LA SHULE</span><span className="info-arrow">↗</span></div>
                <h3>{evt.title}</h3>
                <p>{evt.description}</p>
                {evt.image_url && <MediaPreview url={evt.image_url} title={evt.title} />}
                <small className="home-date">Tarehe: {evt.event_date}</small>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="home-closing">
        <div><span className="section-eyebrow">MWISHO WA SHAMBA SECONDARY SCHOOL</span><h2>Maarifa yanayofungua milango ya kesho.</h2></div>
        <a href="/kuhusu">Jifunze zaidi <span aria-hidden="true">→</span></a>
      </section>
    </main>
  );
}

export default Home;
