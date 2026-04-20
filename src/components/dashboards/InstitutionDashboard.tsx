'use client';

import React from 'react';
import { 
  Leaf, 
  Wind, 
  Users, 
  Trash2,
  Calendar
} from 'lucide-react';

export default function InstitutionDashboard() {
  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h1>Campus Sustainability Portal</h1>
        <p>Real-time impact monitoring for City University premises.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Daily Traffic</span>
          <span className="stat-value">1,240</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>Active users today</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">CO2 Saved</span>
          <span className="stat-value">12.5 kg</span>
          <span className="stat-trend trend-up"><Leaf size={14} /> Environmental Milestone</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Plastic Diverted</span>
          <span className="stat-value">450 kg</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>Total to date</span>
        </div>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 className="card-title">Impact Trends</h3>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '1rem', padding: '1rem' }}>
             {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
               <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--dash-accent)', borderRadius: '4px 4px 0 0', opacity: 0.7 }}></div>
             ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', color: 'var(--dash-text-dim)', fontSize: '0.75rem' }}>
             <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Top Locations</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Main Cafeteria</span>
                <span style={{ fontWeight: 600 }}>1,200 items/week</span>
             </div>
             <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px' }}>
                <div style={{ width: '85%', height: '100%', background: '#3b82f6', borderRadius: '4px' }}></div>
             </div>
             
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                <span>Library North</span>
                <span style={{ fontWeight: 600 }}>840 items/week</span>
             </div>
             <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px' }}>
                <div style={{ width: '60%', height: '100%', background: '#3b82f6', borderRadius: '4px' }}></div>
             </div>
          </div>
        </div>
      </div>

      <div className="card">
         <h3 className="card-title">Sustainability Report</h3>
         <div style={{ display: 'flex', gap: '2rem' }}>
            <div style={{ flex: 1, padding: '2rem', background: '#f0fdf4', borderRadius: '12px', textAlign: 'center' }}>
               <Trash2 size={48} color="#16a34a" style={{ margin: '0 auto 1rem' }} />
               <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Recycling Rate</h4>
               <p style={{ fontSize: '2rem', fontWeight: 800, color: '#16a34a' }}>78%</p>
               <p style={{ color: '#16a34a', fontSize: '0.875rem' }}>+5% from last month</p>
            </div>
            <div style={{ flex: 1, padding: '2rem', background: '#eff6ff', borderRadius: '12px', textAlign: 'center' }}>
               <Users size={48} color="#2563eb" style={{ margin: '0 auto 1rem' }} />
               <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Community Reach</h4>
               <p style={{ fontSize: '2rem', fontWeight: 800, color: '#2563eb' }}>4,200</p>
               <p style={{ color: '#2563eb', fontSize: '0.875rem' }}>Verified active participants</p>
            </div>
         </div>
      </div>
    </div>
  );
}
