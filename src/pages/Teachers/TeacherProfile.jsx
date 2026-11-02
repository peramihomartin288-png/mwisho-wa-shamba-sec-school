import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import './Teachers.css';

function TeacherProfile() {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      const { data } = await supabase.from('profiles').select('*').eq('id', id).single();
      if (data) setTeacher(data);
      setLoading(false);
    };
    fetchTeacher();
  }, [id]);

  if (loading) return <div className="teachers-container"><p>Inapakia...</p></div>;
  if (!teacher) return <div className="teachers-container"><p>Mwalimu hakupatikana.</p></div>;

  return (
    <div className="teacher-profile-container">
      <Link to="/walimu" className="back-btn">← Rudi kwa Walimu</Link>
      
      <div className="profile-card">
        <div className="profile-header">
          {teacher.image_url ? (
            <img src={teacher.image_url} alt={teacher.full_name} className="profile-img" onError={(e) => e.currentTarget.style.display = "none"} />
          ) : (
            <div className="placeholder-img profile-img">Picha</div>
          )}
          <h1>{teacher.full_name}</h1>
          <p className="profile-role">{teacher.role} | {teacher.subject}</p>
        </div>
        
        <div className="profile-body">
          <h3>Wasifu</h3>
          <p>{teacher.bio || 'Maelezo ya mwalimu huyu hayajawekwa bado.'}</p>
        </div>
      </div>
    </div>
  );
}

export default TeacherProfile;
