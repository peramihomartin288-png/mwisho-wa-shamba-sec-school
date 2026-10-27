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
    setStatus('Inatuma ujumbe...');

    const { error } = await supabase.from('messages').insert([
      { name: name, contact_info: contactInfo, message: message }
    ]);

    if (error) {
      setStatus('Kuna kosa limetokea. Tafadhali jaribu tena.');
    } else {
      setStatus('Ujumbe wako umetumwa kwa mafanikio! Tutakujibu hivi punde.');
      setName('');
      setContactInfo('');
      setMessage('');
    }
    setIsSubmitting(false);
  };

  // SKELETON LOADER
  if (loading) {
    return (
      <div className="contact-container">
        <div className="skeleton skeleton-title"></div>
        <div className="contact-grid">
          <div className="skeleton skeleton-card"></div>
          <div className="skeleton skeleton-card"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-container">
      <h1>Mawasiliano</h1>
      
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Wasiliana Nasi</h2>
          <div className="info-item">
            <span className="icon">📍</span>
            <p>{settings?.contact_address}</p>
          </div>
          <div className="info-item">
            <span className="icon">📞</span>
            <p>{settings?.contact_phone}</p>
          </div>
          <div className="info-item">
            <span className="icon">✉️</span>
            <p>{settings?.contact_email}</p>
          </div>
        </div>

        <div className="contact-form">
          <h2>Tuma Ujumbe</h2>
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              placeholder="Jina lako" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              disabled={isSubmitting}
            />
            <input 
              type="text" 
              placeholder="Namba ya simu au Barua pepe" 
              value={contactInfo} 
              onChange={(e) => setContactInfo(e.target.value)} 
              required 
              disabled={isSubmitting}
            />
            <textarea 
              placeholder="Ujumbe wako..." 
              rows="5" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              required 
              disabled={isSubmitting}
            ></textarea>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Inatuma...' : 'Tuma'}
            </button>
          </form>
          {status && <p className="status-msg">{status}</p>}
        </div>
      </div>
    </div>
  );
}

export default Contact;
