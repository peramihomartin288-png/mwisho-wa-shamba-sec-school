import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

function NectaResults() {
  const navigate = useNavigate();
  const [examType, setExamType] = useState('CSEE');
  const [searchType, setSearchType] = useState('list');
  const [year, setYear] = useState('Zote'); // Tumeongeza 'Zote'
  const [examNumber, setExamNumber] = useState('');
  
  const [availableYears, setAvailableYears] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchYears = async () => {
      // Tunavuta miaka yote iliyopo kwa ajili ya mtihani huu
      const { data } = await supabase.from('results_necta').select('year, exam_type');
      if (data) {
        const filteredData = data.filter(item => 
          item.exam_type && item.exam_type.toUpperCase().includes(examType.toUpperCase())
        );
        const years = [...new Set(filteredData.map(item => item.year))].sort().reverse();
        setAvailableYears(years);
      }
    };
    fetchYears();
  }, [examType]);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    let query = supabase.from('results_necta').select('*')
      .ilike('exam_type', examType);

    // Kama mwaka sio 'Zote', chuja kwa mwaka
    if (year !== 'Zote') {
      query = query.eq('year', year);
    }

    // Kama ni utafutaji wa namba, ongeza filter ya namba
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
      // Kama ni namba moja, tupeleke kwenye ukurasa wa maelezo
      if (searchType === 'number') {
        const examInfo = `${data[0].year}${examType.toLowerCase()}`;
        navigate(`/matokeo/necta/view/${examInfo}`, {
          state: { searchType, examNumber }
        });
      } else {
        // Kama ni orodha, tunaweza kupeleka kwenye ukurasa wa matokeo yote
        const examInfo = `zote-${examType.toLowerCase()}`;
        navigate(`/matokeo/necta/view/${examInfo}`, {
          state: { searchType: 'list' }
        });
      }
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
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="Zote">Zote (Miaka Yote)</option>
            {availableYears.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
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

        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Inachunguza...' : 'Tafuta Matokeo'}
        </button>
      </form>
    </div>
  );
}

export default NectaResults;
