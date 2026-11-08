import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const OPTIONS = {
  TERMINAL: [
    { value: 'june', label: 'Terminal', desc: 'Matokeo ya mwezi Juni', flag: 'june_published' },
    { value: 'fullterminal', label: 'Full Terminal', desc: 'Matokeo kamili yenye wastani wa madaraja', flag: 'both' }
  ],
  ANNUAL: [
    { value: 'december', label: 'Annual', desc: 'Matokeo ya mwezi Desemba', flag: 'december_published' },
    { value: 'fullannual', label: 'Full Annual', desc: 'Matokeo kamili yenye wastani wa madaraja', flag: 'both' }
  ],
  MIDTERM: [{ value: 'march', label: 'Midterm', desc: 'Matokeo ya mwezi Machi', flag: 'march_published' }],
  MIDANNUAL: [{ value: 'october', label: 'Midannual', desc: 'Matokeo ya mwezi Oktoba', flag: 'october_published' }]
};

const KNOWN_TYPES = ['terminal', 'midterm', 'march', 'june', 'fullterminal', 'october', 'december', 'fullannual']; // Annual na Midannual pia zinaweza kuwa uploads za results_school

function SchoolResults() {
  const navigate = useNavigate();
  const [rows, setRows] = useState({ terminal: [], annual: [], custom: [] });
  const [period, setPeriod] = useState('');
  const [examType, setExamType] = useState('');
  const [customExamType, setCustomExamType] = useState('');
  const [showOtherExam, setShowOtherExam] = useState(false);
  const [form, setForm] = useState('Form 1');
  const [year, setYear] = useState('');
  const [searchType, setSearchType] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let alive = true;
    Promise.all([
      supabase.from('student_terminal_results').select('form,year,march_published,june_published'),
      supabase.from('student_annual_results').select('form,year,october_published,december_published'),
      supabase.from('results_school').select('exam_type,form,year')
    ]).then(([t, a, c]) => {
      if (!alive) return;
      if (t.error || a.error || c.error) setErrorMsg('Imeshindikana kupakia matokeo yaliyotangazwa. Tafadhali jaribu tena.');
      else setRows({ terminal: t.data || [], annual: a.data || [], custom: c.data || [] });
      setLoading(false);
    });
    return () => { alive = false; };
  }, []);

  const terminalPeriod = period === 'TERMINAL' || period === 'MIDTERM';
  const source = terminalPeriod ? rows.terminal : rows.annual;
  const options = period ? OPTIONS[period].filter(o => source.some(r => o.flag === 'both'
    ? (terminalPeriod ? r.march_published && r.june_published : r.october_published && r.december_published)
    : r[o.flag])) : [];
  const selected = [...OPTIONS.TERMINAL, ...OPTIONS.ANNUAL].find(o => o.value === examType);
  const customTypes = useMemo(() => [...new Set(rows.custom
    .filter(r => r.exam_type && !KNOWN_TYPES.includes(String(r.exam_type).trim().toLowerCase()))
    .map(r => String(r.exam_type).trim()))].sort((a, b) => a.localeCompare(b)), [rows.custom]);
  const customRows = rows.custom.filter(r => String(r.exam_type || '').trim().toLowerCase() === customExamType.toLowerCase());
  const years = useMemo(() => {
    if (customExamType) return [...new Set(customRows.filter(r => r.form === form).map(r => String(r.year)))].sort().reverse();
    return selected ? [...new Set(source.filter(r => {
      const published = selected.flag === 'both'
        ? (period === 'TERMINAL' ? r.march_published && r.june_published : r.october_published && r.december_published)
        : r[selected.flag];
      return published && r.form === form;
    }).map(r => String(r.year)))].sort().reverse() : [];
  }, [source, selected, period, form, customExamType, customRows]);

  useEffect(() => {
    if (years.length && !years.includes(String(year))) setYear(years[0]);
    else if (!years.length) setYear('');
  }, [examType, customExamType, form, period, years.join('|')]);

  const backToPeriod = () => { setPeriod(''); setExamType(''); setCustomExamType(''); setShowOtherExam(false); setErrorMsg(''); };

  const handleSearch = async e => {
    e.preventDefault();
    if (!year || (!selected && !customExamType)) return;
    if (searchType === 'number' && !searchQuery.trim()) {
      setErrorMsg('Tafadhali weka namba au jina la mwanafunzi.');
      return;
    }
    setSearching(true);
    setErrorMsg('');
    let q;
    if (customExamType) {
      q = supabase.from('results_school').select('id').eq('exam_type', customExamType).eq('form', form).eq('year', year);
    } else {
      const terminal = terminalPeriod;
      q = supabase.from(terminal ? 'student_terminal_results' : 'student_annual_results')
        .select('id').eq('form', form).eq('year', year);
      if (selected.flag === 'both') q = terminal
        ? q.eq('march_published', true).eq('june_published', true)
        : q.eq('october_published', true).eq('december_published', true);
      else q = q.eq(selected.flag, true);
    }
    if (searchType === 'number') q = q.eq('student_number', searchQuery.trim());
    else if (searchQuery.trim()) q = q.or(`student_name.ilike.%${searchQuery.trim()}%,student_number.ilike.%${searchQuery.trim()}%`);
    const { data, error } = await q.limit(100);
    setSearching(false);
    if (error || !data?.length) {
      setErrorMsg('Hakuna matokeo yaliyopatikana kwa chaguo uliloweka.');
      return;
    }
    const formSlug = form.toLowerCase().replace(/\s+/g, '');
    const typeSlug = customExamType
      ? `x${encodeURIComponent(customExamType).replace(/-/g, '%2D')}`
      : examType;
    navigate(`/matokeo/shule/view/${year}${typeSlug}-${formSlug}`, { state: { searchType, searchQuery: searchQuery.trim() } });
  };

  if (loading) return <div className="result-form-container"><h2>Matokeo ya Shule</h2><p>Inakagua matokeo yaliyotangazwa...</p></div>;

  if (!period && !customExamType && !showOtherExam) {
    const hasTerminal = rows.terminal.some(r => r.march_published || r.june_published);
    const hasAnnual = rows.annual.some(r => r.october_published || r.december_published);
    return <div className="result-form-container">
      <h2>Matokeo ya Shule</h2><p className="desc">Chagua kundi la matokeo unayotaka kuona.</p>
      <div className="category-grid">
        {rows.terminal.some(r => r.march_published) && <button type="button" className="category-card" onClick={() => { setPeriod('MIDTERM'); setExamType('march'); }}><span className="icon">📄</span><h2>Midterm</h2><p>Matokeo ya mwezi Machi.</p></button>}
        {hasTerminal && <button type="button" className="category-card" onClick={() => setPeriod('TERMINAL')}><span className="icon">📘</span><h2>Terminal</h2><p>Terminal na Full Terminal.</p></button>}
        {rows.annual.some(r => r.october_published) && <button type="button" className="category-card" onClick={() => { setPeriod('MIDANNUAL'); setExamType('october'); }}><span className="icon">📄</span><h2>Midannual</h2><p>Matokeo ya mwezi Oktoba.</p></button>}
        {hasAnnual && <button type="button" className="category-card" onClick={() => setPeriod('ANNUAL')}><span className="icon">📗</span><h2>Annual</h2><p>Annual na Full Annual.</p></button>}
        {customTypes.length > 0 && <button type="button" className="category-card" onClick={() => setShowOtherExam(true)}><span className="icon">📚</span><h2>Other Exam</h2><p>Mitihani mingine iliyotumwa.</p></button>}
      </div>
      {!hasTerminal && !hasAnnual && !customTypes.length && <p className="empty-msg">Kwa sasa hakuna matokeo ya shule yaliyotangazwa.</p>}
      {errorMsg && <p className="error-msg">{errorMsg}</p>}
    </div>;
  }

  if (period && !examType && !customExamType) return <div className="result-form-container">
    <button type="button" className="back-btn" onClick={backToPeriod}>← Rudi kwenye makundi</button>
    <h2>{period === 'TERMINAL' ? 'Matokeo ya Terminal' : period === 'ANNUAL' ? 'Matokeo ya Annual' : period === 'MIDTERM' ? 'Matokeo ya Midterm' : 'Matokeo ya Midannual'}</h2>
    <div className="category-grid">{options.map(o => <button type="button" className="category-card" key={o.value} onClick={() => { setExamType(o.value); setErrorMsg(''); }}><span className="icon">{o.flag === 'both' ? '📊' : '📄'}</span><h2>{o.label}</h2><p>{o.desc}</p></button>)}</div>
    {!options.length && <p className="empty-msg">Hakuna matokeo yaliyotangazwa katika kundi hili.</p>}
  </div>;

  if (showOtherExam && !customExamType) return <div className="result-form-container"><button type="button" className="back-btn" onClick={backToPeriod}>← Rudi kwenye makundi</button><h2>Other Exam</h2><div className="category-grid">{customTypes.map(type => <button type="button" className="category-card" key={type} onClick={() => { setCustomExamType(type); setErrorMsg(''); }}><span className="icon">📄</span><h2>{type}</h2><p>Matokeo yaliyotumwa.</p></button>)}</div></div>;

  const selectedLabel = customExamType || selected?.label || '';
  return <div className="result-form-container">
    <button type="button" className="back-btn" onClick={() => { if (customExamType) { setCustomExamType(''); setShowOtherExam(true); } else if (period === 'MIDTERM' || period === 'MIDANNUAL') { setPeriod(''); setExamType(''); } else { setExamType(''); setCustomExamType(''); } setErrorMsg(''); }}>← Rudi kwenye aina za matokeo</button>
    <h2>{selectedLabel} — Matokeo ya Shule</h2>
    <form onSubmit={handleSearch} className="result-form">
      <div className="form-group"><label>Kidato:</label><select value={form} onChange={e => setForm(e.target.value)}>{['Form 1','Form 2','Form 3','Form 4'].map(v => <option key={v}>{v}</option>)}</select></div>
      <div className="form-group"><label>Mwaka:</label><select value={year} onChange={e => setYear(e.target.value)} required>{years.length ? years.map(y => <option key={y}>{y}</option>) : <option value="">Hakuna matokeo yaliyotumwa</option>}</select></div>
      <div className="form-group"><label>Namna ya Kutafuta:</label><div className="radio-group">
        <label><input type="radio" value="list" checked={searchType === 'list'} onChange={() => setSearchType('list')} /> Orodha ya Wote</label>
        <label><input type="radio" value="number" checked={searchType === 'number'} onChange={() => setSearchType('number')} /> Kwa Namba au Jina</label>
      </div></div>
      <div className="form-group"><label>Namba au Jina (Si lazima kama ni Orodha):</label><input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Mfano: S.3375/001 au Jina" /></div>
      {errorMsg && <p className="error-msg">{errorMsg}</p>}
      <button type="submit" className="search-btn" disabled={searching || !years.length}>{searching ? 'Inachunguza...' : 'Tafuta Matokeo'}</button>
    </form>
  </div>;
}
export default SchoolResults;
