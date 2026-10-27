import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import ResultsTable from './ResultsTable';
import './Results.css';

function ViewResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const { examInfo } = useParams(); // Mfano: 2025csee au 2024midterm-form2

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Vuta taarifa za ziada zilizotumwa (kama ni utafutaji wa namba fulani)
  const { searchType, searchQuery, examNumber } = location.state || { searchType: 'list' };

  useEffect(() => {
    if (!examInfo) {
      navigate('/matokeo');
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      
      // Tunavunja URL. Mfano: "2025csee" -> mwaka = 2025, type = csee
      // Mfano: "2024midterm-form2" -> mwaka = 2024, type = midterm, form = form2
      
      let query;

      if (examInfo.includes('csee') || examInfo.includes('ftna')) {
        // NECTA URL
        const year = examInfo.substring(0, 4); // 2025
        const type = examInfo.substring(4).toUpperCase(); // CSEE

        query = supabase.from('results_necta').select('*')
          .eq('exam_type', type)
          .eq('year', year)
          .order('exam_number', { ascending: true });

        if (examNumber && searchType === 'number') {
          query = query.eq('exam_number', examNumber);
        }
      } else {
        // SHULE URL
        // Tutaivunja kwa alama ya '-'
        const parts = examInfo.split('-'); 
        const yearAndType = parts[0]; // "2024midterm"
        const formPart = parts[1]; // "form2"

        const year = yearAndType.substring(0, 4);
        const type = yearAndType.substring(4);
        const form = formPart.charAt(0).toUpperCase() + formPart.slice(1).replace('form', 'Form '); // "Form 2"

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

  // Kubaini ni NECTA au SHULE kwa ajili ya kuonyesha vichwa
  const isNecta = examInfo && (examInfo.includes('csee') || examInfo.includes('ftna'));
  
  // Kuchukua taarifa za kuonyesha kwenye kichwa
  const displayYear = examInfo ? examInfo.substring(0, 4) : '';

  return (
    <div className="results-container" style={{ paddingTop: '20px' }}>
      <button className="back-btn" onClick={() => navigate(-1)}>← Rudi kwenye Utafutaji</button>
      
      <div className="results-header-info" style={{ marginBottom: '20px', background: '#002b5e', color: 'white', padding: '15px', borderRadius: '8px' }}>
        <h2>{isNecta ? `Matokeo ya NECTA` : `Matokeo ya Shule`}</h2>
        <p>Mwaka: {displayYear} {(searchQuery || examNumber) ? `| Utafutaji: ${searchQuery || examNumber}` : ''}</p>
      </div>

      <ResultsTable results={results} loading={loading} category={isNecta ? 'NECTA' : 'SHULE'} searchType={searchType} />
    </div>
  );
}

export default ViewResults;
