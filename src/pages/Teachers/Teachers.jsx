import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import './Teachers.css';

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      const { data } = await supabase.from('profiles').select('*');
      if (data) setTeachers(data);
      setLoading(false);
    };
    fetchTeachers();
  }, []);

  if (loading) {
    return (
      <div className="teachers-container">
        <h1>Walimu Wetu</h1>
        <div className="skeleton skeleton-list"></div>
        <div className="skeleton skeleton-list"></div>
        <div className="skeleton skeleton-list"></div>
      </div>
    );
  }

  return (
    <div className="teachers-container">
      <h1>Majina na Wasifu wa Walimu wa Mwisho wa Shamba Secondary School</h1>
      <section aria-labelledby="teachers-search-intro">
        <h2 id="teachers-search-intro">Tafuta mwalimu kwa jina</h2>
        <p>Orodha hii ina walimu wa Mwisho wa Shamba Secondary School, Mombo, Korogwe. Chagua jina la mwalimu ili kuona wasifu wake, nafasi yake na somo analofundisha. Kila mwalimu ana ukurasa wake wa wasifu unaoweza kupatikana kwenye Google kwa jina lake baada ya kuorodheshwa.</p>
      </section>
      {teachers.length === 0 ? (
        <p className="empty-msg">Hakuna walimu waliowekwa kwa sasa.</p>
      ) : (
        <div className="teachers-list">
          {teachers.map((teacher) => (
            <Link to={`/walimu/${teacher.id}`} key={teacher.id} className="teacher-item">
              <div className="teacher-image">
                {teacher.image_url ? (
                  <img src={teacher.image_url} alt={teacher.full_name} onError={(e) => e.currentTarget.style.display = "none"} />
                ) : (
                  <div className="placeholder-img">Picha</div>
                )}
              </div>
              <div className="teacher-info">
                <h3>{teacher.full_name}</h3>
                <p className="teacher-role">{teacher.role} | {teacher.subject}</p>
                <p className="teacher-bio">{teacher.bio ? teacher.bio.substring(0, 100) + '...' : 'Maelezo hayapo.'}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Teachers;
