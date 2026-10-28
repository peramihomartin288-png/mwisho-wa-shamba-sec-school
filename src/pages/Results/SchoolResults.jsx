import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

function SchoolResults() {
  const navigate = useNavigate();
  
  const [examType, setExamType] = useState('');
  const [form, setForm] = useState('Form 1');
  const [searchType, setSearchType] = useState('list');
  const [year, setYear] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [availableExamTypes, setAvailableExamTypes] = useState([]);
  const [availableYears, setAvailableYears] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Vuta Aina za Mitihani
  useEffect(() => {
    const fetchExamTypes = async () => {
      const { data } = await supabase.from('results_school').select('exam_type');
      if (data && data.length > 0) {
        const types = [...new Set(data.map(item => item.exam_type))];
        setAvailableExamTypes(types);
        setExamType(types[0]);
      }
    };
    fetchExamTypes();
  }, []);

  // 2. Vuta Miaka pekee (Kama ilivyo kwa NECTA)
  useEffect(() => {
    const fetchYears = async () => {
      if (!examType) return;
      
      setAvailableYears([]);
      setYear(''); 

      // Tunavuta mwaka pekee kwa usalama wa kasi
      const { data } = await supabase.from('results_school')
        .select('year')
        .eq('exam_type', examType)
        .eq('form', form);

      if (data && data.length > 0) {
        const years = [...new Set(data.map(item => item.year))].sort().reverse();
        setAvailableYears(years);
        setYear(years[0]); 
      }
    };
    fetchYears();
  }, [examType, form]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!year) return;

    setLoading(true);
    setErrorMsg('');

    let query = supabase.from('results_school').select('id')
      .eq('exam_type', examType)
      .eq('form', form)
      .eq('year', year);

    if (searchType === 'number') {
      if (!searchQuery) {
        setErrorMsg('Tafadhali weka namba au jina.');
        setLoading(false);
        return;
      }
      query = query.eq('student_number', searchQuery);
    } else if (searchQuery) {
       query = query.or(`student_name.ilike.%${searchQuery}%,student_number.ilike.%${searchQuery}%`);
    }

    const { data } = await query;
    setLoading(false);

    if (data && data.length > 0) {
      const cleanExamType = examType.toLowerCase().replace(/\s+/g, '');
      const cleanForm = form.toLowerCase().replace(/\s+/g, '');
      const examInfo = `${year}${cleanExamType}-${cleanForm}`;

      navigate(`/matokeo/shule/view/${examInfo}`, {
        state: { searchType, searchQuery }
      });
    } else {
      setErrorMsg('Hakuna matokeo yaliyopatikana.');
    }
  };

  return (
    <div className="result-form-container">
      <h2>Matokeo ya Shule</h2>
      <form onSubmit={handleSearch} className="result-form">
        <div className="form-group">
          <label>Aina ya Mtihani:</label>
          <select value={examType} onChange={(e) => setExamType(e.target.value)}>
            {availableExamTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Kidato:</label>
          <select value={form} onChange={(e) => setForm(e.target.value)}>
            <option value="Form 1">Form 1</option>
            <option value="Form 2">Form 2</option>
            <option value="Form 3">Form 3</option>
            <option value="Form 4">Form 4</option>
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
              Kwa Namba au Jina
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>Namba au Jina (Si lazima kama ni Orodha):</label>
          <input 
            type="text" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            placeholder="Mfano: S.3375/001 au Jina"
          />
        </div>

        {errorMsg && <p className="error-msg">{errorMsg}</p>}

        <button type="submit" className="search-btn" disabled={loading || availableYears.length === 0}>
          {loading ? 'Inachunguza...' : 'Tafuta Matokeo'}
        </button>
      </form>
    </div>
  );
}

export default SchoolResults;
