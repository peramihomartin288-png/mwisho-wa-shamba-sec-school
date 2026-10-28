import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function PerformanceChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Tunavuta takwimu za shule kutoka table ya exam_centres
      const { data: centres } = await supabase.from('exam_centres').select('*');

      if (centres) {
        // Tunapanga data kwa mwaka
        const chartDataMap = {};

        centres.forEach(c => {
          if (!chartDataMap[c.year]) {
            chartDataMap[c.year] = { year: c.year };
          }

          // Kuhesabu asilimia ya ufaulu (Div 1 hadi 4)
          const passed = (c.div_1 || 0) + (c.div_2 || 0) + (c.div_3 || 0) + (c.div_4 || 0);
          const total = passed + (c.div_0 || 0);
          const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;

          // Tunaweka asilimia kwenye mwaka husika kulingana na aina ya mtihani
          // Kama exam_type haipo kwenye table yetu ya exam_centres, tutatumia 'CSEE' kama default
          const type = c.exam_type || 'CSEE'; 
          chartDataMap[c.year][type] = percentage;
        });

        // Kubadilisha Object kuwa Array na kupanga kwa mwaka
        const sortedData = Object.values(chartDataMap).sort((a, b) => a.year.localeCompare(b.year));
        setData(sortedData);
      }
    };
    fetchData();
  }, []);

  if (data.length === 0) return null;

  return (
    <div className="chart-container" style={{ marginTop: '40px', background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
      <h3 style={{ color: '#002b5e', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>
        📈 Maendeleo ya Ufaulu (Asilimia)
      </h3>
      
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="year" tick={{ fill: '#555' }} />
            <YAxis unit="%" domain={[0, 100]} tick={{ fill: '#555' }} />
            <Tooltip 
              formatter={(value) => [`${value}%`, '']}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            
            {/* Bars mbili kwa mwaka: CSEE na FTNA */}
            <Bar dataKey="CSEE" name="CSEE (Form 4)" fill="#002b5e" radius={[4, 4, 0, 0]} barSize={40} />
            <Bar dataKey="FTNA" name="FTNA (Form 2)" fill="#ffd700" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;
