import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import ResultsTable from './ResultsTable';
import './Results.css';

function ViewResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { examInfo } = useParams(); 

  const [results, setResults] = useState([]);
  const [centreData, setCentreData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { searchType, searchQuery, examNumber } = location.state || { searchType: 'list' };

  useEffect(() => {
    if (!examInfo) {
      navigate('/matokeo');
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      let query;
      const isAllYears = examInfo.startsWith('zote-');

      if (examInfo.includes('csee') || examInfo.includes('ftna') || isAllYears) {
        const type = isAllYears ? examInfo.split('-')[1].toUpperCase() : examInfo.substring(4).toUpperCase();
        
        // 1. Vuta matokeo ya wanafunzi
        query = supabase.from('results_necta').select('*')
          .ilike('exam_type', type)
          .order('year', { ascending: false })
          .order('exam_number', { ascending: true });

        // 2. Kama sio miaka yote, chuja mwaka na vuta takwimu za shule
        if (!isAllYears) {
          const year = examInfo.substring(0, 4);
          query = query.eq('year', year);
          
          // TUNATAFUTA KWA school_number, exam_type, NA year (Kulingana na Primary Key yako)
          const { data: centre } = await supabase.from('exam_centres')
            .select('*')
            .eq('school_number', 'S3375')
            .eq('exam_type', type) // Tumeongeza hii
            .eq('year', year)
            .single();
            
          if (centre) setCentreData(centre);
        }

        if (examNumber && searchType === 'number') {
          query = query.eq('exam_number', examNumber);
        }

      } else {
        // SHULE (Hapa hakuna mabadiliko makubwa)
        const parts = examInfo.split('-'); 
        const yearAndType = parts[0]; 
        const formPart = parts[1]; 

        const year = yearAndType.substring(0, 4);
        const type = yearAndType.substring(4);
        const form = formPart.charAt(0).toUpperCase() + formPart.slice(1).replace('form', 'Form ');

        query = supabase.from('results_school').select('*')
          .eq('exam_type', type)
          .eq('form', form)
          .eq('year', year)
          .order('student_number', { ascending: true });

        if (searchQuery && searchType === 'number') {
          query = query.eq('student_number', searchQuery);
        } else if (searchQuery && searchType === 'list') {
          query = query.or(`student_name.ilike.%${searchQuery}%,student_number.ilike.%${searchQuery}%`);
        }
      }

      const { data } = await query;
      if (data) setResults(data);
      setLoading(false);
    };

    fetchResults();
  }, [examInfo, searchType, searchQuery, examNumber, navigate]);

  const isNecta = examInfo && (examInfo.includes('csee') || examInfo.includes('ftna') || examInfo.startsWith('zote-'));
  const displayYear = examInfo && !examInfo.startsWith('zote-') ? examInfo.substring(0, 4) : 'Zote';

  return (
    <div className="results-container" style={{ paddingTop: '20px' }}>
      <button className="back-btn" onClick={() => navigate('/matokeo')}>
        ← Rudi kwenye Utafutaji
      </button>
      
      <div className="results-header-info" style={{ marginBottom: '20px', background: '#002b5e', color: 'white', padding: '15px', borderRadius: '8px' }}>
        <h2>{isNecta ? `Matokeo ya NECTA` : `Matokeo ya Shule`}</h2>
        <p>Mwaka: {displayYear} {(searchQuery || examNumber) ? `| Utafutaji: ${searchQuery || examNumber}` : ''}</p>
      </div>

      <ResultsTable results={results} loading={loading} category={isNecta ? 'NECTA' : 'SHULE'} searchType={searchType} centreData={centreData} />
    </div>
  );
}

export default ViewResults;
