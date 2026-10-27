function ResultsTable({ results, loading, category, searchType, centreData }) {
  if (loading) return <p className="loading-text">Inatafuta matokeo...</p>;
  if (results.length === 0) return <p className="empty-msg">Hakuna matokeo yaliyopatikana.</p>;

  const showSummary = searchType === 'list';

  // 1. Hesabu za Muhtasari (Division Summary) kutoka kwa wanafunzi
  const summary = { F: { I: 0, II: 0, III: 0, IV: 0, '0': 0 }, M: { I: 0, II: 0, III: 0, IV: 0, '0': 0 } };
  
  results.forEach(r => {
    const sex = r.sex && r.sex.toUpperCase() === 'F' ? 'F' : 'M'; 
    const div = ['I','II','III','IV','0'].includes(r.division) ? r.division : '0';
    summary[sex][div]++;
  });

  return (
    <div className="results-table-wrapper">
      
      {/* OVERALL PERFORMANCE - Tunaionyesha kama category ni NECTA na centreData ipo */}
      {showSummary && category === 'NECTA' && centreData && (
        <div className="overall-performance" style={{ background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #ddd' }}>
          <h3 style={{ marginTop: 0, color: '#002b5e' }}>EXAMINATION CENTRE OVERALL PERFORMANCE</h3>
          <p><strong>Jumla ya Waliofaulu:</strong> {centreData.total_passed}</p>
          <p><strong>GPA ya Shule:</strong> {centreData.centre_gpa}</p>
        </div>
      )}

      {/* MUHTASARI WA DIVISION */}
      {showSummary && category === 'NECTA' && (
        <>
          <h3>MUHTASARI WA DIVISION (DIVISION PERFORMANCE SUMMARY)</h3>
          <div className="table-scroll">
            <table className="results-table summary-table">
              <thead>
                <tr>
                  <th>JINSIA</th>
                  <th>DIV I</th>
                  <th>DIV II</th>
                  <th>DIV III</th>
                  <th>DIV IV</th>
                  <th>DIV 0</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>KE (F)</td>
                  <td>{summary.F.I}</td><td>{summary.F.II}</td><td>{summary.F.III}</td><td>{summary.F.IV}</td><td>{summary.F['0']}</td>
                </tr>
                <tr>
                  <td>ME (M)</td>
                  <td>{summary.M.I}</td><td>{summary.M.II}</td><td>{summary.M.III}</td><td>{summary.M.IV}</td><td>{summary.M['0']}</td>
                </tr>
                <tr>
                  <td>JUMLA</td>
                  <td>{summary.F.I + summary.M.I}</td>
                  <td>{summary.F.II + summary.M.II}</td>
                  <td>{summary.F.III + summary.M.III}</td>
                  <td>{summary.F.IV + summary.M.IV}</td>
                  <td>{summary.F['0'] + summary.M['0']}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}

      <h3>ORODHA YA MATOKEO (WANAFUNZI)</h3>
      <div className="table-scroll">
        <table className="results-table main-table">
          <thead>
            <tr>
              {category === 'SHULE' && <th>JINA</th>}
              <th>NAMBA</th>
              <th>JINSIA</th>
              <th>JUMLA</th>
              <th>DIV</th>
              <th>MASOMO (DETAILED SUBJECTS)</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => {
              let subjectsString = 'Hakuna';
              if (r.subjects) {
                if (typeof r.subjects === 'string') subjectsString = r.subjects;
                else if (r.subjects.raw) subjectsString = r.subjects.raw;
                else subjectsString = Object.entries(r.subjects).map(([key, val]) => `${key}-${val}`).join(', ');
              }
              
              return (
                <tr key={r.id}>
                  {category === 'SHULE' && <td>{r.student_name}</td>}
                  <td>{r.student_number || r.exam_number}</td>
                  <td>{r.sex}</td>
                  <td>{r.points}</td>
                  <td>{r.division}</td>
                  <td className="subjects-cell">{subjectsString}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResultsTable;
