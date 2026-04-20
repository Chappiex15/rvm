'use client';

import React from 'react';
import { mockRvmTransactions } from '@/lib/mockRvmData';
import { Package, Search, Filter, Download } from 'lucide-react';

export default function ActivityPage() {
  return (
    <div className="activity-page">
      <div className="welcome-section">
        <h1>Recycling Activity</h1>
        <p>A complete history of your environmental contributions.</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ position: 'relative', width: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--dash-text-dim)' }} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid var(--dash-border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.75rem 1rem' }}><Filter size={18} /> Filter</button>
            <button className="btn btn-secondary" style={{ padding: '0.75rem 1rem' }}><Download size={18} /> Export</button>
          </div>
        </div>

        <div className="table-wrapper">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--dash-text-dim)', fontSize: '0.875rem' }}>
                <th style={{ padding: '1rem' }}>ID</th>
                <th>Item Type</th>
                <th>Machine</th>
                <th>Date & Time</th>
                <th>Value</th>
                <th>Points</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mockRvmTransactions.map((tx) => (
                <tr key={tx.id} style={{ borderTop: '1px solid var(--dash-border)', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1rem', color: 'var(--dash-text-dim)' }}>#{tx.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ padding: '6px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--dash-accent)', borderRadius: '6px' }}>
                        <Package size={16} />
                      </div>
                      {tx.item_type.toUpperCase()}
                    </div>
                  </td>
                  <td>SmartRVM-001</td>
                  <td>{new Date(tx.timestamp).toLocaleString()}</td>
                  <td>${tx.cash_value.toFixed(2)}</td>
                  <td style={{ color: 'var(--dash-accent)', fontWeight: 700 }}>+{tx.points_earned}</td>
                  <td><span style={{ padding: '4px 8px', background: '#f0fdf4', color: '#16a34a', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Verified</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
