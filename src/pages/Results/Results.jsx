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
        <p className="desc">Tafuta matokeo ya Kidato cha Pili (NECTA FTNA), Kidato cha Nne (NECTA CSEE), au matokeo ya mitihani ya ndani ya Mwisho wa Shamba Secondary School.</p>
        <section className="results-seo-intro" aria-labelledby="results-seo-heading">
          <h2 id="results-seo-heading">Matokeo ya NECTA na Matokeo ya Shule</h2>
          <p>Mfumo huu unakusaidia kutafuta matokeo ya Kidato cha Pili (Form Two / FTNA) na Kidato cha Nne (Form Four / CSEE) kwa mwaka wa mtihani unaochagua.</p>
          <p>Pia unaweza kutafuta matokeo ya mitihani ya ndani ya shule, ikiwemo Midterm, Terminal, Midannual na Annual, kulingana na matokeo yaliyotangazwa na shule.</p>
          <p>Chagua kundi la matokeo hapa chini, kisha fuata maelekezo ya kutafuta. Kwa kulinda faragha, taarifa binafsi za mwanafunzi hazikusudiwi kuorodheshwa kama kurasa za umma kwenye Google.</p>
        </section>
        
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
