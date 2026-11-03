function ResultsTable({ results, loading, category, searchType, centreData, resultMode }) {
  if (loading) return <p className="loading-text">Inatafuta matokeo...</p>;
  if (!results.length) return <p className="empty-msg">Hakuna matokeo yaliyopatikana.</p>;
  const showSummary = searchType === 'list';
  const full = resultMode === 'fullterminal' || resultMode === 'fullannual';
  const summary = { F: { I: 0, II: 0, III: 0, IV: 0, '0': 0, ABS: 0 }, M: { I: 0, II: 0, III: 0, IV: 0, '0': 0, ABS: 0 } };
  const gpaValues = [];
  results.forEach(r => {
    const sex = r.sex?.toUpperCase() === 'F' ? 'F' : 'M';
    const divStr = String(r.division || '').trim().toUpperCase(); const division = ['I','II','III','IV','0'].includes(divStr) ? divStr : (divStr === 'ABS' || divStr === 'INC' ? 'ABS' : '0');
    summary[sex][division]++;
    const gpa = Number(r.gpa);
    if (r.gpa !== null && r.gpa !== undefined && r.gpa !== '' && Number.isFinite(gpa)) gpaValues.push(gpa);
  });
  const totalGpa = gpaValues.length
    ? (gpaValues.reduce((sum, value) => sum + value, 0) / gpaValues.length).toFixed(2)
    : '—';
  const order = ["CIV", "HIST", "GEO", "ED/KISLAMU", "B/KNOWL", "KISW", "ENGL", "LIT ENG", "PHY", "CHEM", "BIO", "B/MATH"];
  const subjectNames = {
    CIV: 'Civics', HIST: 'History', GEO: 'Geography', 'ED/KISLAMU': 'Elimu ya Dini',
    'B/KNOWL': 'Bible Knowledge', KISW: 'Kiswahili', ENGL: 'English',
    'LIT ENG': 'Literature in English', PHY: 'Physics', CHEM: 'Chemistry',
    BIO: 'Biology', 'B/MATH': 'Basic Mathematics', MATH: 'Mathematics',
    HISABATI: 'Hisabati', KISWAHILI: 'Kiswahili', KIINGEREZA: 'Kiingereza'
  };
  const isGrade = value => typeof value === 'string' && /^[A-F]$/i.test(value.trim());
  const subjectText = subjects => {
    if (!subjects) return 'Hakuna';
    if (typeof subjects === 'string') {
      try { subjects = JSON.parse(subjects); } catch { return subjects; }
    }
    if (subjects.raw) {
      try { subjects = typeof subjects.raw === 'string' ? JSON.parse(subjects.raw) : subjects.raw; }
      catch { return String(subjects.raw); }
    }
    const gradeFor = value => {
      if (value && typeof value === 'object') {
        const candidates = full
          ? [value.average_grade, value.full_grade, value.fullterminal_grade, value.fullannual_grade, value.grade]
          : [value[`${resultMode}_grade`], value[resultMode], value.grade, value.mark];
        const grade = candidates.find(isGrade);
        return grade ? grade.trim().toUpperCase() : '—';
      }
      if (typeof value === 'string' && /^\\s*([A-F]|—)\\s*\\|/.test(value)) return value.split('|')[0].trim().toUpperCase() + ' (' + value.split('|').slice(1).join('|').trim() + ')';
      return isGrade(value) ? value.trim().toUpperCase() : '—';
    };
    if (Array.isArray(subjects)) {
      return subjects.map((item, index) => {
        if (!item || typeof item !== 'object') return null;
        const subjectName = item.subject || item.name || `Somo ${index + 1}`;
        return `${subjectName}: ${gradeFor(item)}`;
      }).filter(Boolean).join(', ') || 'Hakuna';
    }
    if (typeof subjects !== 'object') return 'Hakuna';
    const keys = [...order.filter(k => k in subjects), ...Object.keys(subjects).filter(k => !order.includes(k))];
    return keys.map(key => {
      const value = subjects[key];
      const subjectName = value && typeof value === 'object'
        ? (value.subject || value.name || subjectNames[key] || key)
        : (subjectNames[key] || key);
      return `${subjectName}: ${gradeFor(value)}`;
    }).join(', ') || 'Hakuna';
  };
  return <div className="results-table-wrapper">
    {showSummary && category === 'NECTA' && centreData && <div className="overall-performance" style={{ background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #ddd' }}>
      <h3 style={{ marginTop: 0, color: '#002b5e' }}>EXAMINATION CENTRE OVERALL PERFORMANCE</h3>
      <p><strong>Jumla ya Waliofaulu:</strong> {centreData.total_passed}</p><p><strong>GPA ya Shule:</strong> {centreData.centre_gpa}</p>
    </div>}
    {showSummary && category === 'SHULE' && <section className="overall-performance" style={{ background: '#f8f9fa', padding: '18px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #ddd' }}>
      <h3 style={{ marginTop: 0, color: '#002b5e' }}>MUHTASARI WA GPA NA DIVISION</h3>
      <p><strong>GPA ya Jumla:</strong> {totalGpa}</p>
      <div className="table-scroll"><table className="results-table summary-table">
        <thead><tr><th>JINSIA</th><th>DIV I</th><th>DIV II</th><th>DIV III</th><th>DIV IV</th><th>DIV 0</th><th>ABS</th><th>JUMLA</th></tr></thead>
        <tbody>
          <tr><td>ME (M)</td><td>{summary.M.I}</td><td>{summary.M.II}</td><td>{summary.M.III}</td><td>{summary.M.IV}</td><td>{summary.M['0']}</td><td>{summary.M.ABS}</td><td>{Object.values(summary.M).reduce((a, b) => a + b, 0)}</td></tr>
          <tr><td>KE (F)</td><td>{summary.F.I}</td><td>{summary.F.II}</td><td>{summary.F.III}</td><td>{summary.F.IV}</td><td>{summary.F['0']}</td><td>{summary.F.ABS}</td><td>{Object.values(summary.F).reduce((a, b) => a + b, 0)}</td></tr>
          <tr><td>JUMLA</td><td>{summary.F.I + summary.M.I}</td><td>{summary.F.II + summary.M.II}</td><td>{summary.F.III + summary.M.III}</td><td>{summary.F.IV + summary.M.IV}</td><td>{summary.F['0'] + summary.M['0']}</td><td>{summary.F.ABS + summary.M.ABS}</td><td>{results.length}</td></tr>
        </tbody>
      </table></div>
    </section>}
    {showSummary && category === 'NECTA' && <><h3>MUHTASARI WA DIVISION (DIVISION PERFORMANCE SUMMARY)</h3><div className="table-scroll"><table className="results-table summary-table">
      <thead><tr><th>JINSIA</th><th>DIV I</th><th>DIV II</th><th>DIV III</th><th>DIV IV</th><th>DIV 0</th></tr></thead>
      <tbody>
        <tr><td>KE (F)</td><td>{summary.F.I}</td><td>{summary.F.II}</td><td>{summary.F.III}</td><td>{summary.F.IV}</td><td>{summary.F['0']}</td></tr>
        <tr><td>ME (M)</td><td>{summary.M.I}</td><td>{summary.M.II}</td><td>{summary.M.III}</td><td>{summary.M.IV}</td><td>{summary.M['0']}</td></tr>
        <tr><td>JUMLA</td><td>{summary.F.I + summary.M.I}</td><td>{summary.F.II + summary.M.II}</td><td>{summary.F.III + summary.M.III}</td><td>{summary.F.IV + summary.M.IV}</td><td>{summary.F['0'] + summary.M['0']}</td></tr>
      </tbody></table></div></>}
    <h3>ORODHA YA MATOKEO (WANAFUNZI)</h3><div className="table-scroll"><table className="results-table main-table">
      <thead><tr>{category === 'SHULE' && <th>JINA</th>}<th>NAMBA</th><th>JINSIA</th>
        {category === 'NECTA' && <><th>JUMLA</th><th>DIV</th></>}
        {category === 'SHULE' && <>{full && <th>GPA</th>}<th className="division-heading">DIVISION</th></>}
        <th>MASOMO (DETAILED SUBJECTS)</th></tr></thead>
      <tbody>{results.map(r => <tr key={r.id || r.student_number || r.exam_number}>
        {category === 'SHULE' && <td>{r.student_name}</td>}<td>{r.student_number || r.exam_number || '—'}</td><td>{r.sex}</td>
        {category === 'NECTA' && <><td>{r.points}</td><td>{r.division}</td></>}
        {category === 'SHULE' && <>{full && <td>{r.gpa ?? '—'}</td>}<td className="division-cell">{r.division || '—'}</td></>}
        <td className="subjects-cell">{subjectText(r.subjects)}</td>
      </tr>)}</tbody>
    </table></div>
  </div>;
}
export default ResultsTable;
