import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './Contact.css';

function Contact() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('settings').select('*').limit(1).single();
      if (data) setSettings(data);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('Ujumbe unatuma...');
    const { error } = await supabase.from('messages').insert([
      { name, contact_info: contactInfo, message }
    ]);

    if (error) {
      setStatus('Kuna tatizo limetokea. Tafadhali jaribu tena baadaye.');
    } else {
      setStatus('Ujumbe wako umetumwa kwa mafanikio. Asante kwa kuwasiliana nasi!');
      setName('');
      setContactInfo('');
      setMessage('');
    }
    setIsSubmitting(false);
  };

  if (loading) {
    return <main className="contact-container contact-loading" aria-label="Inapakia mawasiliano"><div className="contact-skeleton-hero" /><div className="contact-skeleton-grid"><div /><div /></div></main>;
  }

  return (
    <main className="contact-container">
      <section className="contact-hero">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">TUKO TAYARI KUKUSAIDIA</span>
          <h1>Wasiliana na Shule</h1>
          <p>Una swali, maoni au unahitaji taarifa zaidi? Tuma ujumbe au tumia mawasiliano yetu hapa chini. Tutafurahi kusikia kutoka kwako.</p>
          <div className="contact-hero-points"><span>● Majibu kwa wakati</span><span>● Mawasiliano rasmi ya shule</span></div>
        </div>
        <div className="contact-hero-art" aria-hidden="true"><span>✉</span><i>✦</i><b>CONNECT</b></div>
      </section>

      <div className="contact-section-heading"><span className="contact-eyebrow">MAWASILIANO RASMI</span><h2>Tunapatikana kwa ajili yako</h2><p>Chagua njia rahisi ya kuwasiliana nasi.</p></div>

      <section className="contact-grid">
        <div className="contact-info">
          <div className="contact-card-heading"><span className="contact-heading-icon">⌖</span><div><h2>Taarifa za Mawasiliano</h2><p>Wasiliana nasi kupitia taarifa hizi.</p></div></div>
          <div className="contact-info-list">
            {settings?.contact_address && <div className="contact-info-item"><span className="contact-info-icon">⌖</span><div><small>ANUANI</small><p>{settings.contact_address}</p></div></div>}
            {settings?.contact_phone && <a className="contact-info-item" href={'tel:' + settings.contact_phone.replace(/[^+\d]/g, '')}><span className="contact-info-icon">☎</span><div><small>SIMU</small><p>{settings.contact_phone}</p></div><span className="contact-item-arrow">↗</span></a>}
            {settings?.contact_email && <a className="contact-info-item" href={'mailto:' + settings.contact_email}><span className="contact-info-icon">✉</span><div><small>BARUA PEPE</small><p>{settings.contact_email}</p></div><span className="contact-item-arrow">↗</span></a>}
            {!settings?.contact_address && !settings?.contact_phone && !settings?.contact_email && <p className="contact-no-details">Taarifa za mawasiliano zitaonekana hapa pindi zitakapowekwa na uongozi wa shule.</p>}
          </div>
          <div className="contact-info-note"><span>✦</span><p>Mwisho wa Shamba Secondary School<br /><small>Mombo, Korogwe, Tanga</small></p></div>
        </div>

        <div className="contact-form">
          <div className="contact-card-heading"><span className="contact-heading-icon">✎</span><div><h2>Tutumie Ujumbe</h2><p>Jaza sehemu zilizo hapa chini.</p></div></div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Jina lako</label>
            <input id="contact-name" type="text" placeholder="Andika jina lako" value={name} onChange={e => setName(e.target.value)} required disabled={isSubmitting} />
            <label htmlFor="contact-details">Namba ya simu au barua pepe</label>
            <input id="contact-details" type="text" placeholder="Mf. 07XX XXX XXX" value={contactInfo} onChange={e => setContactInfo(e.target.value)} required disabled={isSubmitting} />
            <label htmlFor="contact-message">Ujumbe wako</label>
            <textarea id="contact-message" placeholder="Andika ujumbe wako hapa..." rows="5" value={message} onChange={e => setMessage(e.target.value)} required disabled={isSubmitting} />
            <button type="submit" disabled={isSubmitting}><span>{isSubmitting ? 'Inatuma...' : 'Tuma ujumbe'}</span><b aria-hidden="true">→</b></button>
          </form>
          {status && <p className={'status-msg ' + (status.startsWith('Kuna') ? 'status-error' : 'status-success')} role="status">{status}</p>}
          <p className="contact-privacy-note">Taarifa utakazotuma zitatumika kujibu ujumbe wako pekee.</p>
        </div>
      </section>
    </main>
  );
}

export default Contact;
