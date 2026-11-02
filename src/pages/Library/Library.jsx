import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './Library.css';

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
const isImageUrl = (url = "") => {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  if (lowerUrl.includes(".pdf") || lowerUrl.includes("/pdf")) return false;
  return /\.(png|jpe?g|gif|webp|avif|svg|bmp|tiff?)($|\?)/i.test(lowerUrl);
};

const MediaPreview = ({ url, title = "Media", fileType = "" }) => {
  if (!url) return null;
  if (fileType.toLowerCase() === "pdf" || url.toLowerCase().includes(".pdf") || url.toLowerCase().includes("/pdf")) {
    return <div style={{ marginTop: "12px", width: "100%", height: "500px" }}><iframe src={url} title={title} style={{ width: "100%", height: "100%", border: "none", borderRadius: "12px" }} /></div>;
  }
  const embedUrl = getVideoEmbedUrl(url);
  if (embedUrl) return <div style={{ marginTop: "12px", width: "100%", aspectRatio: "16/9" }}><iframe src={embedUrl} title={title} style={{ width: "100%", height: "100%", border: "none", borderRadius: "12px" }} allowFullScreen /></div>;
  if (isVideoUrl(url)) return <div style={{ marginTop: "12px", width: "100%" }}><video src={url} controls style={{ width: "100%", maxHeight: "420px", borderRadius: "12px", background: "#000" }} /></div>;
  if (isImageUrl(url)) return <a href={url} target="_blank" rel="noreferrer"><img src={url} alt={title} loading="lazy" style={{ display: "block", width: "100%", height: "auto", maxHeight: "none", borderRadius: "12px", objectFit: "contain" }} /></a>;
  return <a href={url} target="_blank" rel="noreferrer" className="download-btn" download>Pakua / Fungua</a>;
};


function Library() {
  const [files, setFiles] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [allForms, setAllForms] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Hali ya Vichujio
  const [selectedForm, setSelectedForm] = useState('Zote');
  const [selectedSubject, setSelectedSubject] = useState('Zote');
  const [fileType, setFileType] = useState('Zote');

  useEffect(() => {
    const fetchData = async () => {
      const [filesRes, subjectsRes, formsRes] = await Promise.all([
        supabase.from('library').select('*').order('created_at', { ascending: false }),
        supabase.from('subjects').select('*').order('name'),
        supabase.from('forms').select('*').order('name')
      ]);

      if (filesRes.data) setFiles(filesRes.data);
      if (subjectsRes.data) setAllSubjects(subjectsRes.data);
      if (formsRes.data) setAllForms(formsRes.data);
      
      setLoading(false);
    };
    fetchData();
  }, []);

  // 1. Tafuta masomo yaliyopo kwenye faili za kidato kilichochaguliwa
  const availableSubjects = allSubjects.filter(subject => {
    if (selectedForm === 'Zote') return true; 
    return files.some(file => file.form === selectedForm && file.subject === subject.name);
  });

  // 2. Kama mtumiaji akibadilisha Kidato, na Somo alilochagua awali halipo, linaondolewa
  useEffect(() => {
    if (selectedSubject !== 'Zote') {
      const isSubjectAvailable = availableSubjects.some(sub => sub.name === selectedSubject);
      if (!isSubjectAvailable) {
        setSelectedSubject('Zote');
      }
    }
  }, [selectedForm, availableSubjects, selectedSubject]);

  // 3. Kuchuja faili za mwisho
  const filteredFiles = files.filter(file => {
    const matchForm = selectedForm === 'Zote' || file.form === selectedForm;
    const matchSubject = selectedSubject === 'Zote' || file.subject === selectedSubject;
    const matchType = fileType === 'Zote' || file.file_type === fileType;
    return matchForm && matchSubject && matchType;
  });

  return (
    <div className="library-container">
      <h1>Maktaba ya Shule</h1>
      <p className="library-desc">Pakua Notes na Mitihani ya Zamani (Past Papers) hapa.</p>

      {/* Vichujio */}
      <div className="filters">
        <select value={selectedForm} onChange={(e) => setSelectedForm(e.target.value)}>
          <option value="Zote">Kidato (Zote)</option>
          {allForms.map(f => (
            <option key={f.id} value={f.name}>{f.name}</option>
          ))}
        </select>

        <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
          <option value="Zote">Somo (Zote)</option>
          {availableSubjects.map(s => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
        </select>

        <select value={fileType} onChange={(e) => setFileType(e.target.value)}>
          <option value="Zote">Aina (Zote)</option>
          <option value="Notes">Notes</option>
          <option value="Past Paper">Past Paper</option>
          <option value="VIDEO">Video</option>
          <option value="IMAGE">Picha</option>
        </select>
      </div>

      {/* Orodha ya Faili */}
      {loading ? (
        <div className="skeleton skeleton-list"></div>
      ) : filteredFiles.length === 0 ? (
        <p className="empty-msg">Hakuna faili zilizopatikana kwa vichujio hivi.</p>
      ) : (
        <div className="file-list">
          {filteredFiles.map((file) => (
            <div key={file.id} className="file-card">
              <div className="file-icon">{file.file_type === 'VIDEO' ? '🎬' : file.file_type === 'IMAGE' ? '🖼️' : '📄'}</div>
              <div className="file-info">
                <h3>{file.title}</h3>
                <p>{file.form} | {file.subject} | {file.file_type}</p>
              </div>
              {file.file_type === 'VIDEO' || file.file_type === 'IMAGE' || isVideoUrl(file.file_url) || isImageUrl(file.file_url) ? <MediaPreview url={file.file_url} title={file.title} fileType={file.file_type} /> : <a href={file.file_url} target="_blank" rel="noopener noreferrer" className="download-btn" download>Pakua</a>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Library;
