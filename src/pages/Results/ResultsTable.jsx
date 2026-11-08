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

  const total = key => summary.F[key] + summary.M[key];
  const countTotal = sex => Object.values(summary[sex]).reduce((a, b) => a + b, 0);
  const candidateName = r => category === 'SHULE' ? r.student_name : (r.student_name || '');
  const candidateNumber = r => r.student_number || r.exam_number || '—';
  const candidatePoints = r => r.points ?? r.total_points ?? '—';

  return <div className="results-table-wrapper necta-results-view">
    <header className="necta-view-heading">
      <h1>{category === 'NECTA' ? 'EXAMINATION RESULTS' : 'SCHOOL EXAMINATION RESULTS'}</h1>
      <h2>{centreData?.school_name || 'MWISHO WA SHAMBA SECONDARY SCHOOL'}</h2>
      {centreData?.year && <p>{centreData.year} EXAMINATION</p>}
    </header>

    {showSummary && <section className="necta-division-summary">
      <h3>DIVISION PERFORMANCE SUMMARY</h3>
      <div className="table-scroll"><table className="results-table summary-table">
        <colgroup><col /><col /><col /><col /><col /><col /></colgroup>
        <thead><tr><th>SEX</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>0</th></tr></thead>
        <tbody>
          <tr><td>F</td><td>{summary.F.I}</td><td>{summary.F.II}</td><td>{summary.F.III}</td><td>{summary.F.IV}</td><td>{summary.F['0']}</td></tr>
          <tr><td>M</td><td>{summary.M.I}</td><td>{summary.M.II}</td><td>{summary.M.III}</td><td>{summary.M.IV}</td><td>{summary.M['0']}</td></tr>
          <tr><td>T</td><td>{total('I')}</td><td>{total('II')}</td><td>{total('III')}</td><td>{total('IV')}</td><td>{total('0')}</td></tr>
        </tbody>
      </table></div>
    </section>}

    <section className="necta-candidates-section">
      <h3>ORODHA YA MATOKEO (WANAFUNZI)</h3>
      <div className="table-scroll"><table className="results-table main-table">
        <thead><tr><th>CNO</th><th>SEX</th><th>AGCT</th><th>DIV</th><th>DETAILED SUBJECTS</th></tr></thead>
        <tbody>{results.map(r => <tr key={r.id || r.student_number || r.exam_number}>
          <td className="candidate-number-name"><strong>{candidateNumber(r)}</strong>{candidateName(r) && <span>{candidateName(r)}</span>}</td>
          <td>{r.sex || '—'}</td>
          <td>{category === 'NECTA' ? candidatePoints(r) : (r.points ?? r.total_points ?? '—')}</td>
          <td>{r.division || '—'}</td>
          <td className="subjects-cell">{subjectText(r.subjects)}</td>
        </tr>)}</tbody>
      </table></div>
    </section>

    {showSummary && <section className="necta-overall-performance">
      <h3>EXAMINATION CENTRE OVERALL PERFORMANCE</h3>
      <table className="results-table summary-table"><tbody>
        <tr><th>REGISTERED CANDIDATES</th><td>{results.length}</td></tr>
        <tr><th>DIVISION I</th><td>{total('I')}</td></tr>
        <tr><th>DIVISION II</th><td>{total('II')}</td></tr>
        <tr><th>DIVISION III</th><td>{total('III')}</td></tr>
        <tr><th>DIVISION IV</th><td>{total('IV')}</td></tr>
        <tr><th>DIVISION 0</th><td>{total('0')}</td></tr>
        <tr><th>ABSENT / INCOMPLETE</th><td>{summary.F.ABS + summary.M.ABS}</td></tr>
        <tr><th>AVERAGE GPA</th><td>{totalGpa}</td></tr>
      </tbody></table>
    </section>}
  </div>;
}
export default ResultsTable;
