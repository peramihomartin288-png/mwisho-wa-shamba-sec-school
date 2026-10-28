import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

function NectaResults() {
  const navigate = useNavigate();
  const [examType, setExamType] = useState('CSEE');
  const [searchType, setSearchType] = useState('list');
  const [year, setYear] = useState(''); 
  const [examNumber, setExamNumber] = useState('');
  
  const [availableYears, setAvailableYears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchYears = async () => {
      setYear('');
      // Tunavuta mwaka na aina ya mtihani pekee (sio data zote za mwanafunzi)
      // Hii inarahisisha mfumo na kurudisha data haraka
      const { data, error } = await supabase
        .from('results_necta')
        .select('year, exam_type');

      if (data) {
        // Kuchuja kwa aina ya mtihani (CSEE/FTNA)
        const filteredData = data.filter(item => 
          item.exam_type && item.exam_type.toUpperCase().includes(examType.toUpperCase())
        );
        
        // Kuchukua miaka yote na kuondoa marudio
        const years = [...new Set(filteredData.map(item => item.year))].sort().reverse();
        setAvailableYears(years);
        
        if (years.length > 0) {
          setYear(years[0]); // Chagua mwaka wa kwanza kiotomatiki
        }
      }
    };
    fetchYears();
  }, [examType]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!year) return;

    setLoading(true);
    setErrorMsg('');

    let query = supabase.from('results_necta').select('*')
      .eq('year', year)
      .ilike('exam_type', examType);

    if (searchType === 'number') {
      if (!examNumber) {
        setErrorMsg('Tafadhali weka namba ya mtihani.');
        setLoading(false);
        return;
      }
      query = query.eq('exam_number', examNumber);
    }

    const { data } = await query;
    setLoading(false);

    if (data && data.length > 0) {
      const examInfo = `${year}${examType.toLowerCase()}`;
      navigate(`/matokeo/necta/view/${examInfo}`, {
        state: { searchType, examNumber }
      });
    } else {
      setErrorMsg('Hakuna matokeo yaliyopatikana kwa taarifa ulizoweka.');
    }
  };

  return (
    <div className="result-form-container">
      <h2>Matokeo ya NECTA ({examType})</h2>
      <form onSubmit={handleSearch} className="result-form">
        <div className="form-group">
          <label>Aina ya Mtihani:</label>
          <select value={examType} onChange={(e) => setExamType(e.target.value)}>
            <option value="CSEE">Form 4 (CSEE)</option>
            <option value="FTNA">Form 2 (FTNA)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Mwaka:</label>
          <select value={year} onChange={(e) => setYear(e.target.value)} required>
            {availableYears.length === 0 ? (
              <option value="">Hakuna Matokeo</option>
            ) : (
              availableYears.map(y => (
                <option key={y} value={y}>{y}</option>
              ))
            )}
          </select>
        </div>

        <div className="form-group">
          <label>Namna ya Kutafuta:</label>
          <div className="radio-group">
            <label>
              <input type="radio" value="list" checked={searchType === 'list'} onChange={() => setSearchType('list')} />
              Orodha ya Wote
            </label>
            <label>
              <input type="radio" value="number" checked={searchType === 'number'} onChange={() => setSearchType('number')} />
              Kwa Namba ya Mtihani
            </label>
          </div>
        </div>

        {searchType === 'number' && (
          <div className="form-group">
            <label>Namba ya Mtihani (Mfano: S3375/0001):</label>
            <input 
              type="text" 
              value={examNumber} 
              onChange={(e) => setExamNumber(e.target.value)} 
              required={searchType === 'number'} 
            />
          </div>
        )}

        {errorMsg && <p className="error-msg">{errorMsg}</p>}

        <button type="submit" className="search-btn" disabled={loading || availableYears.length === 0}>
          {loading ? 'Inachunguza...' : 'Tafuta Matokeo'}
        </button>
      </form>
    </div>
  );
}

export default NectaResults;
