function ResultsTable({ results, loading, category, searchType, centreData, resultMode }) {
  if (loading) return <p className="loading-text">Inatafuta matokeo...</p>;
  if (!results.length) return <p className="empty-msg">Hakuna matokeo yaliyopatikana.</p>;
  
  const showSummary = searchType === 'list';
  const full = resultMode === 'fullterminal' || resultMode === 'fullannual';
  const summary = { F: { I: 0, II: 0, III: 0, IV: 0, '0': 0, ABS: 0 }, M: { I: 0, II: 0, III: 0, IV: 0, '0': 0, ABS: 0 } };
  
  const gpaValues = [];
  results.forEach(r => {
    const sex = r.sex?.toUpperCase() === 'F' ? 'F' : 'M';
    const divStr = String(r.division || '').trim().toUpperCase();
    const division = ['I','II','III','IV','0'].includes(divStr) ? divStr : (divStr === 'ABS' || divStr === 'INC' ? 'ABS' : '0');
    summary[sex][division]++;

    // --- HESABU YA GPA (NECTA SYSTEM) ---
    let subjects = r.subjects;
    if (typeof subjects === 'string') { 
      try { subjects = JSON.parse(subjects); } catch { subjects = {}; } 
    }
    
    if (subjects && typeof subjects === 'object') {
      const pointsArr = [];
      Object.values(subjects).forEach(val => {
        if (typeof val === 'string' && val.includes('|')) {
          const grade = val.split('|')[0].trim().toUpperCase();
          const pointMap = { 'A': 1, 'B': 2, 'C': 3, 'D': 4, 'F': 5 };
          if (pointMap[grade]) pointsArr.push(pointMap[grade]);
        }
      });
      
      if (pointsArr.length > 0) {
        pointsArr.sort((a, b) => a - b); // Panga points ndogo kwanza (bora)
        const best7 = pointsArr.slice(0, 7); // Chukua 7 bora
        const sum = best7.reduce((a, b) => a + b, 0);
        const calcGpa = sum / best7.length; // Wastani wa points (NECTA GPA)
        gpaValues.push(calcGpa);
      }
    }
  });

  const totalGpa = gpaValues.length
    ? (gpaValues.reduce((sum, value) => sum + value, 0) / gpaValues.length).toFixed(2)
    : '—';

  const order = [
    "HISTORY OF TANZANIA", "HISTORY (YA KAWAIDA)", "BUSINESS STUDIES", "GEOGRAPHY", 
    "KISWAHILI", "ENGLISH", "EDK", "PHYSICS", "CHEMISTRY", "BIOLOGY", "BASIC MATHEMATICS", "CIVICS"
  ];
  
  const subjectNames = {
    "HISTORY OF TANZANIA": "H/TZ",
    "HISTORY (YA KAWAIDA)": "HIST",
    "BUSINESS STUDIES": "B/STUD",
    "GEOGRAPHY": "GEO",
    "KISWAHILI": "KISW",
    "ENGLISH": "ENGL",
    "EDK": "EDK",
    "PHYSICS": "PHY",
    "CHEMISTRY": "CHEM",
    "BIOLOGY": "BIO",
    "BASIC MATHEMATICS": "B/MATH",
    "CIVICS": "CIV"
  };

  const subjectText = subjects => {
    if (!subjects) return 'Hakuna';
    if (typeof subjects === 'string') {
      try { subjects = JSON.parse(subjects); } catch { return subjects; }
    }
    if (typeof subjects !== 'object') return 'Hakuna';

    const keys = [...order.filter(k => k in subjects), ...Object.keys(subjects).filter(k => !order.includes(k))];
    
    return keys.map(key => {
      const value = subjects[key];
      const abbr = subjectNames[key] || key;
      if (typeof value === 'string' && value.includes('|')) {
        const grade = value.split('|')[0].trim();
        return `${abbr}-${grade}`;
      }
      return `${abbr}-${value}`;
    }).join('. ');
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
        {category === 'SHULE' && <><th className="division-heading">DIVISION</th></>}
        <th>MASOMO (DETAILED SUBJECTS)</th></tr></thead>
      <tbody>{results.map(r => <tr key={r.id || r.student_number || r.exam_number}>
        {category === 'SHULE' && <td>{r.student_name}</td>}<td>{r.student_number || r.exam_number}</td><td>{r.sex}</td>
        {category === 'NECTA' && <><td>{r.points}</td><td>{r.division}</td></>}
        {category === 'SHULE' && <><td className="division-cell">{r.division || '—'}</td></>}
        <td className="subjects-cell">{subjectText(r.subjects)}</td>
      </tr>)}</tbody>
    </table></div>
  </div>;
}
export default ResultsTable;
