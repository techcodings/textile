// src/pages/FeatureA.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Activity, AlertTriangle, CheckCircle, Layers, RefreshCw } from "lucide-react";
import { generateTrendForecast } from "../api";

const COLORS = ["#34d399", "#f4ff4e", "#ff6b6b"];

const StatBox = ({ title, value, subtext, status }) => (
  <div className="kpi-card" style={{textAlign: 'left'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
      <span className="kpi-label" style={{marginBottom: 0}}>{title}</span>
      {status === "Critical" ? <AlertTriangle color="var(--accent-alert)" size={20}/> : <CheckCircle color="var(--accent-green)" size={20}/>}
    </div>
    <h2 className="kpi-value">{value}</h2>
    <p className="kpi-change">{subtext}</p>
  </div>
);

const FeatureA = () => {
  const [category, setCategory] = useState("Denim");
  const [region, setRegion] = useState("Line D3");
  const [timeHorizon, setTimeHorizon] = useState("next 4 batches");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadForecast = async () => {
    setLoading(true);
    try {
      const result = await generateTrendForecast({ category, region, timeHorizon });
      setData(result);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  useEffect(() => { loadForecast(); }, []);

  return (
    <motion.div 
      className="page-wrapper"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    >
      <div className="section-block" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
           <h1>Fabric Inspection</h1>
           <p>Multimodal Analysis: CV + Sensors + QA Logs</p>
        </div>
        <button className="pill-button" onClick={loadForecast} disabled={loading}>
          {loading ? <Activity className="spin" size={18}/> : <RefreshCw size={18}/>} 
          {loading ? " Scanning..." : " Refresh Data"}
        </button>
      </div>

      {/* Dark Dropdown Inputs */}
      <div className="info-card section-block">
        <div className="scenario-fields">
           <div className="field-label">
             Category
             <select value={category} onChange={e => setCategory(e.target.value)}>
               <option>Denim</option>
               <option>Knit T-shirts</option>
               <option>Technical Textiles</option>
             </select>
           </div>
           <div className="field-label">
             Production Line
             <select value={region} onChange={e => setRegion(e.target.value)}>
               <option>Line D3</option>
               <option>Line A1</option>
               <option>Finishing Unit</option>
             </select>
           </div>
           <div className="field-label">
             Horizon
             <select value={timeHorizon} onChange={e => setTimeHorizon(e.target.value)}>
               <option>next 4 batches</option>
               <option>next shift</option>
             </select>
           </div>
        </div>
      </div>

      {data && (
        <>
          {/* KPI Strip */}
          <div className="kpi-strip-grid section-block">
            <StatBox 
              title="Batch Quality" 
              value={data.summary.totalForecastedRevenueLabel} 
              subtext={data.summary.totalForecastedRevenueChangeLabel} 
              status="Normal"
            />
            <StatBox 
              title="Line Status" 
              value={data.summary.hotSkuUnitsLabel} 
              subtext={data.summary.hotSkuChangeLabel} 
              status="Normal"
            />
            <StatBox 
              title="Active Alerts" 
              value={data.summary.emergingTrendsCountLabel} 
              subtext={data.summary.emergingTrendsChangeLabel} 
              status="Critical"
            />
          </div>

          {/* Visual Inspection & Charts */}
          <div className="feature-grid section-block">
            
            {/* Visual Defect Map (CV Simulation) */}
            <div className="chart-card">
               <h3 className="chart-card-title"><Layers size={20}/> Defect Detection Map</h3>
               <div style={{
                  height: '300px', 
                  width:'100%', 
                  background: '#0a0a0a', 
                  borderRadius: '12px', 
                  position: 'relative', 
                  overflow: 'hidden',
                  border: '1px dashed var(--border-light)'
               }}>
                 <div style={{
                   position: 'absolute', inset: 0, 
                   backgroundImage: 'linear-gradient(45deg, #141414 25%, transparent 25%, transparent 75%, #141414 75%, #141414), linear-gradient(45deg, #141414 25%, transparent 25%, transparent 75%, #141414 75%, #141414)',
                   backgroundSize: '20px 20px',
                   backgroundPosition: '0 0, 10px 10px',
                   opacity: 0.5
                 }}></div>
                 
                 {/* Simulated Defect Boxes */}
                 {data.defectsFound?.map((defect, i) => (
                   <motion.div 
                     key={i}
                     initial={{ scale: 0 }} animate={{ scale: 1 }} delay={i * 0.2}
                     style={{
                       position: 'absolute',
                       left: `${defect.x}%`, top: `${defect.y}%`,
                       border: `2px solid ${defect.severity === 'Critical' ? 'var(--accent-alert)' : 'var(--accent-yellow)'}`,
                       padding: '4px 8px',
                       background: 'rgba(0,0,0,0.8)',
                       borderRadius: '4px',
                       fontSize: '0.7rem',
                       color: '#fff',
                       boxShadow: '0 0 15px rgba(0,0,0,0.5)'
                     }}
                   >
                     {defect.type} ({defect.confidence}%)
                   </motion.div>
                 ))}
                 
                 <div style={{position:'absolute', bottom:10, left:10, fontSize:'0.7rem', color:'var(--text-dim)'}}>
                   Live Feed: Camera 04
                 </div>
               </div>
            </div>

            {/* Line Chart */}
            <div className="chart-card">
               <h3 className="chart-card-title">Trend: Defect Rate vs Yield</h3>
               <div style={{height: '300px', width:'100%'}}>
                 <ResponsiveContainer>
                   <LineChart data={data.forecastSeries}>
                     <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                     <XAxis dataKey="name" stroke="#666" fontSize={12} />
                     <YAxis stroke="#666" fontSize={12} />
                     <Tooltip contentStyle={{backgroundColor: '#0f160f', borderColor: '#333', borderRadius:'8px'}} />
                     <Line type="monotone" dataKey="Citrus Soda" name="Defect Rate (%)" stroke="#ff6b6b" strokeWidth={2} dot={{r:4}} />
                     <Line type="monotone" dataKey="Berry Blast" name="Yield (%)" stroke="#34d399" strokeWidth={2} dot={{r:4}} />
                   </LineChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </div>

          {/* Detailed Insights */}
          <div className="feature-grid">
             <div className="info-card">
                <h3 className="chart-card-title">Telemetry & QA</h3>
                <ul className="list-card" style={{marginBottom: '1.5rem'}}>
                   {data.sensorTelemetry?.map((s, i) => (
                     <li key={i} className="list-card-item" style={{display:'flex', justifyContent:'space-between', padding:'0.5rem 0', borderBottom:'1px solid var(--border-light)'}}>
                       <span style={{color: 'var(--text-secondary)'}}>{s.name}</span>
                       <span style={{color: s.status === 'Normal' ? 'var(--accent-green)' : 'var(--accent-alert)', fontWeight:'bold'}}>
                         {s.value}
                       </span>
                     </li>
                   ))}
                </ul>
                <h4 className="chart-card-subtitle">Recommendations</h4>
                <ul className="reasoning-list">
                   {data.qaRecommendations?.map((rec, i) => (
                     <li key={i} style={{marginBottom: '0.5rem', fontSize:'0.9rem'}}>→ {rec}</li>
                   ))}
                </ul>
             </div>

             <div className="chart-card">
               <h3 className="chart-card-title">Batch Status</h3>
               <div style={{height: '200px', width:'100%'}}>
                 <ResponsiveContainer>
                   <PieChart>
                     <Pie data={data.sentimentBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} innerRadius={40}>
                       {data.sentimentBreakdown.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                     </Pie>
                     <Tooltip contentStyle={{backgroundColor: '#0f160f', borderColor: '#333', borderRadius:'8px'}} />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
               <div style={{textAlign:'center', color:'var(--text-dim)', fontSize:'0.8rem', marginTop:'0.5rem'}}>
                 Current Batch Distribution
               </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default FeatureA;