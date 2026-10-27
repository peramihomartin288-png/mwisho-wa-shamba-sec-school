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

      if (examInfo.includes('csee') || examInfo.includes('ftna')) {
        const year = examInfo.substring(0, 4);
        const type = examInfo.substring(4).toUpperCase();

        // Vuta takwimu za shule
        const { data: centre, error: centreErr } = await supabase.from('exam_centres')
          .select('*')
          .eq('school_number', 'S3375')
          .eq('year', year)
          .single();
          
        if (centreErr) console.log("Centre Error:", centreErr);
        if (centre) setCentreData(centre);

        // Vuta wanafunzi
        query = supabase.from('results_necta').select('*')
          .eq('year', year)
          .ilike('exam_type', type)
          .order('exam_number', { ascending: true });

        if (examNumber && searchType === 'number') {
          query = query.eq('exam_number', examNumber);
        }

      } else {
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

      const { data, error } = await query;
      if (error) console.log("Query Error:", error);
      if (data) setResults(data);
      setLoading(false);
    };

    fetchResults();
  }, [examInfo, searchType, searchQuery, examNumber, navigate]);

  const isNecta = examInfo && (examInfo.includes('csee') || examInfo.includes('ftna'));
  const displayYear = examInfo ? examInfo.substring(0, 4) : '';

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
