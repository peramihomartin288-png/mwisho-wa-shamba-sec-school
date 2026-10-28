import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function PerformanceChart() {
  const [cseeData, setCseeData] = useState([]);
  const [ftnaData, setFtnaData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data: centres } = await supabase.from('exam_centres').select('*');

      if (centres) {
        const cseeMap = {};
        const ftnaMap = {};

        centres.forEach(c => {
          // Kuhesabu asilimia ya ufaulu
          const passed = (c.div_1 || 0) + (c.div_2 || 0) + (c.div_3 || 0) + (c.div_4 || 0);
          const total = passed + (c.div_0 || 0);
          const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;

          // Kama exam_type haipo, chukulia kama CSEE (kama tulivyofanya awali)
          const type = c.exam_type ? c.exam_type.toUpperCase() : 'CSEE';

          if (type === 'CSEE') {
            cseeMap[c.year] = { year: c.year, percentage };
          } else if (type === 'FTNA') {
            ftnaMap[c.year] = { year: c.year, percentage };
          }
        });

        setCseeData(Object.values(cseeMap).sort((a, b) => a.year.localeCompare(b.year)));
        setFtnaData(Object.values(ftnaMap).sort((a, b) => a.year.localeCompare(b.year)));
      }
    };
    fetchData();
  }, []);

  if (cseeData.length === 0 && ftnaData.length === 0) return null;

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
              <BarChart data={cseeData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#555' }} />
                <YAxis unit="%" domain={[0, 100]} tick={{ fill: '#555' }} />
                <Tooltip formatter={(value) => [`${value}%`, 'Ufaulu']} cursor={{ fill: 'rgba(0, 43, 94, 0.1)' }} />
                <Bar dataKey="percentage" fill="#002b5e" radius={[4, 4, 0, 0]} barSize={40} />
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
              <BarChart data={ftnaData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#555' }} />
                <YAxis unit="%" domain={[0, 100]} tick={{ fill: '#555' }} />
                <Tooltip formatter={(value) => [`${value}%`, 'Ufaulu']} cursor={{ fill: 'rgba(255, 215, 0, 0.1)' }} />
                <Bar dataKey="percentage" fill="#ffd700" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

    </div>
  );
}

export default PerformanceChart;
