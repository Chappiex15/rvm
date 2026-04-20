'use client';

import React from 'react';
import { 
  Globe, 
  Shield, 
  BarChart3, 
  Settings,
  Server,
  Zap
} from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h1>Global System Overview</h1>
        <p>WECO Engineering Master Control Panel</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Machines</span>
          <span className="stat-value">1,420</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>Global deployment</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Network Status</span>
          <span className="stat-value" style={{ color: '#10b981' }}>Healthy</span>
          <span className="stat-trend">99.9% Uptime</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Material</span>
          <span className="stat-value">142 Tons</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>Recycled to date</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">System Revenue</span>
          <span className="stat-value">$14.2M</span>
          <span className="stat-trend trend-up">+8.4% YOY</span>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">System Infrastructure Monitoring</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
           <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--dash-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#6366f1' }}>
                 <Server size={18} /> <strong>API Clusters</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                 <span>Load Avg</span>
                 <span style={{ fontWeight: 600 }}>0.42</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: '#e2e8f0', margin: '0.5rem 0' }}>
                 <div style={{ width: '42%', height: '100%', background: '#6366f1' }}></div>
              </div>
           </div>
           
           <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--dash-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#10b981' }}>
                 <Zap size={18} /> <strong>Processing Nodes</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                 <span>Active</span>
                 <span style={{ fontWeight: 600 }}>84/84</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: '#e2e8f0', margin: '0.5rem 0' }}>
                 <div style={{ width: '100%', height: '100%', background: '#10b981' }}></div>
              </div>
           </div>

           <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid var(--dash-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#f59e0b' }}>
                 <Shield size={18} /> <strong>Security Logs</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                 <span>Incidents</span>
                 <span style={{ fontWeight: 600 }}>0</span>
              </div>
              <div style={{ width: '100%', height: '4px', background: '#e2e8f0', margin: '0.5rem 0' }}>
                 <div style={{ width: '0%', height: '100%', background: '#f59e0b' }}></div>
              </div>
           </div>
        </div>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
         <div className="card">
            <h3 className="card-title">User Distribution</h3>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
               <Globe size={120} color="var(--dash-border)" style={{ margin: '0 auto' }} />
               <p style={{ marginTop: '1rem', color: 'var(--dash-text-dim)' }}>Global usage heatmap data loading...</p>
            </div>
         </div>
         <div className="card">
            <h3 className="card-title">Recent System Events</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {[
                 { event: 'New ISP Registered', target: 'EcoCycle Ltd', time: '2 mins ago', type: 'info' },
                 { event: 'Firmware Update Push', target: 'V2.4.1 (Global)', time: '1 hour ago', type: 'system' },
                 { event: 'Critical Capacity Alert', target: 'Machine #BR-92', time: '3 hours ago', type: 'warning' },
                 { event: 'Deployment Complete', target: 'Singapore Sector 4', time: '5 hours ago', type: 'success' }
               ].map((e, i) => (
                 <div key={i} style={{ padding: '1rem', borderBottom: '1px solid var(--dash-border)', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                       <div style={{ fontWeight: 600 }}>{e.event}</div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--dash-text-dim)' }}>{e.target}</div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--dash-text-dim)' }}>{e.time}</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
