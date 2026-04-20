'use client';

import React from 'react';
import { 
  Activity, 
  AlertTriangle, 
  DollarSign, 
  Package, 
  MapPin, 
  Circle
} from 'lucide-react';
import { mockRvmMachines } from '@/lib/mockRvmData';

export default function ISPDashboard() {
  const machines = mockRvmMachines;

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h1>ISP Control Center</h1>
        <p>Managing {machines.length} active machines across the network.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Payouts</span>
          <span className="stat-value">$1,240.50</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>This month</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">System Health</span>
          <span className="stat-value">94%</span>
          <span className="stat-trend trend-up">Optimal Performance</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Collected</span>
          <span className="stat-value">8,420</span>
          <span className="stat-label" style={{ fontSize: '0.75rem' }}>Items this week</span>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Machine Status & Fleet Management</h3>
        <div className="table-wrapper">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--dash-text-dim)', fontSize: '0.875rem' }}>
                <th style={{ padding: '1rem' }}>Machine Name</th>
                <th>Location</th>
                <th>Status</th>
                <th>Plastic Fill</th>
                <th>Can Fill</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {machines.map((m) => (
                <tr key={m.id} style={{ borderTop: '1px solid var(--dash-border)', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>{m.name}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={14} /> {m.location}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Circle size={10} fill={m.status === 'online' ? '#10b981' : m.status === 'full' ? '#f59e0b' : '#ef4444'} color="transparent" />
                      {m.status.toUpperCase()}
                    </div>
                  </td>
                  <td>
                    <div style={{ width: '100px', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${m.fill_level_plastic}%`, height: '100%', background: m.fill_level_plastic > 90 ? '#ef4444' : '#10b981' }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem' }}>{m.fill_level_plastic}%</span>
                  </td>
                  <td>
                    <div style={{ width: '100px', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${m.fill_level_can}%`, height: '100%', background: m.fill_level_can > 90 ? '#ef4444' : '#10b981' }}></div>
                    </div>
                    <span style={{ fontSize: '0.75rem' }}>{m.fill_level_can}%</span>
                  </td>
                  <td>
                    <button style={{ padding: '0.5rem 1rem', background: 'var(--dash-accent)', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem' }}>
                       Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ background: '#fff1f1', borderColor: '#fee2e2' }}>
         <h3 className="card-title" style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={20} /> Critical Alerts
         </h3>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ padding: '0.75rem', background: '#fff', borderRadius: '8px', border: '1px solid #fee2e2', display: 'flex', justifyContent: 'space-between' }}>
               <span><strong>SmartRVM-002</strong> is reaching capacity (98% Plastic)</span>
               <span style={{ color: '#991b1b', fontWeight: 600 }}>Action Required</span>
            </div>
            <div style={{ padding: '0.75rem', background: '#fff', borderRadius: '8px', border: '1px solid #fee2e2', display: 'flex', justifyContent: 'space-between' }}>
               <span><strong>SmartRVM-003</strong> reported a sensor error at 09:12 AM</span>
               <span style={{ color: '#991b1b', fontWeight: 600 }}>Dispatching Tech</span>
            </div>
         </div>
      </div>
    </div>
  );
}
