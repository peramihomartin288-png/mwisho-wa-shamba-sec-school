import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function PerformanceChart() {
  const [cseeData, setCseeData] = useState([]);
  const [ftnaData, setFtnaData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: centres } = await supabase.from('exam_centres').select('*');

      if (centres && centres.length > 0) {
        // 1. Tafuta mwaka wa kwanza na wa mwisho kwenye database
        const years = centres.map(c => parseInt(c.year));
        const minYear = Math.min(...years);
        const maxYear = Math.max(...years);

        // 2. Tengeneza orodha ya miaka yote kuanzia mwanzo hadi mwisho
        const allYears = [];
        for (let y = minYear; y <= maxYear; y++) {
          allYears.push(y.toString());
        }

        // 3. Panga data ya CSEE
        const cseeMap = {};
        const ftnaMap = {};

        centres.forEach(c => {
          const passed = (c.div_1 || 0) + (c.div_2 || 0) + (c.div_3 || 0) + (c.div_4 || 0);
          const total = passed + (c.div_0 || 0);
          const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;
          const type = c.exam_type ? c.exam_type.toUpperCase() : 'CSEE';

          if (type === 'CSEE') cseeMap[c.year] = percentage;
          if (type === 'FTNA') ftnaMap[c.year] = percentage;
        });

        // 4. Jenga data ya mwisho ikiwa na miaka yote (hata kama haina data)
        const finalCsee = allYears.map(year => ({
          year: year,
          percentage: cseeMap[year] || 0 // Kama hakuna data, weka 0
        }));

        const finalFtna = allYears.map(year => ({
          year: year,
          percentage: ftnaMap[year] || 0
        }));

        setCseeData(finalCsee);
        setFtnaData(finalFtna);
      }
    };
    fetchData();
  }, []);

  if (cseeData.length === 0 && ftnaData.length === 0) return null;

  // Mapambo ya Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{`Mwaka: ${label}`}</p>
          <p style={{ margin: 0, color: payload[0].payload.percentage === 0 ? '#999' : '#002b5e' }}>
            {`Ufaulu: ${payload[0].payload.percentage}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', marginTop: '40px' }}>
      
      {/* Grafu ya CSEE */}
      {cseeData.length > 0 && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#002b5e', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>
            📈 Maendeleo ya Ufaulu: CSEE (Form 4)
          </h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              {/* Tumeongeza barCategoryGap ili bars zipate nafasi kubwa */}
              <BarChart data={cseeData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#555', fontSize: 12 }} />
                <YAxis unit="%" domain={[0, 100]} tick={{ fill: '#555' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 43, 94, 0.1)' }} />
                {/* Tumepanua barSize kuwa 30 */}
                <Bar dataKey="percentage" fill="#002b5e" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Grafu ya FTNA */}
      {ftnaData.length > 0 && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#b8860b', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>
            📈 Maendeleo ya Ufaulu: FTNA (Form 2)
          </h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={ftnaData} margin={{ top: 20, right: 10, left: -20, bottom: 5 }} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#555', fontSize: 12 }} />
                <YAxis unit="%" domain={[0, 100]} tick={{ fill: '#555' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 215, 0, 0.1)' }} />
                {/* Tumepanua barSize kuwa 30 */}
                <Bar dataKey="percentage" fill="#ffd700" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

    </div>
  );
}

export default PerformanceChart;
