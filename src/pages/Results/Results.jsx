import { useState } from 'react';
import NectaResults from './NectaResults';
import SchoolResults from './SchoolResults';
import PerformanceChart from './PerformanceChart'; // Ongeza hii
import './Results.css';

function Results() {
  const [category, setCategory] = useState(null);

  if (!category) {
    return (
      <div className="results-container">
        <h1>Matokeo ya Mitihani</h1>
        <p className="desc">Chagua aina ya matokeo unayotaka kuangalia.</p>
        
        <div className="category-grid">
          <button className="category-card" onClick={() => setCategory('NECTA')}>
            <span className="icon">🏛️</span>
            <h2>Matokeo ya NECTA</h2>
            <p>Form 2 (FTNA) na Form 4 (CSEE)</p>
          </button>
          
          <button className="category-card" onClick={() => setCategory('SHULE')}>
            <span className="icon">🏫</span>
            <h2>Matokeo ya Shule</h2>
            <p>Midterm, Terminal, Annual, Joint n.k.</p>
          </button>
        </div>

        {/* WEKA GRAFU HAPA CHINI YA VITUFE */}
        <PerformanceChart />
      </div>
    );
  }

  return (
    <div className="results-container">
      <button className="back-btn" onClick={() => setCategory(null)}>← Rudi Nyuma</button>
      {category === 'NECTA' ? <NectaResults /> : <SchoolResults />}
    </div>
  );
}

export default Results;
