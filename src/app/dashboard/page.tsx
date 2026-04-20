'use client';

import React, { useState } from 'react';
import { 
  TrendingUp, 
  Package, 
  Gift, 
  Banknote,
  ArrowRight
} from 'lucide-react';
import { mockRvmProfiles, mockRvmTransactions } from '@/lib/mockRvmData';
import { useAuth } from '@/lib/authContext';
import { useRouter } from 'next/navigation';
import ISPDashboard from '@/components/dashboards/ISPDashboard';
import InstitutionDashboard from '@/components/dashboards/InstitutionDashboard';
import AdminDashboard from '@/components/dashboards/AdminDashboard';

export default function RVMDashboardPage() {
  const { user: authUser, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) return <div style={{ padding: '2rem', color: '#fff' }}>Loading...</div>;
  if (!authUser) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  const activeRole = authUser.role;
  
  // Simulating fetching current user data based on active role
  const user = mockRvmProfiles.find(p => p.id === authUser.id) || mockRvmProfiles[0];
  const transactions = mockRvmTransactions;

  const renderRoleDashboard = () => {
    switch (activeRole) {
      case 'isp':
        return <ISPDashboard />;
      case 'institution':
        return <InstitutionDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return (
          <div className="dashboard-content">
            <div className="welcome-section">
              <h1>Welcome back, {user.full_name.split(' ')[0]}!</h1>
              <p>You've recycled 42 items this month. Keep it up!</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Total Points</span>
                <span className="stat-value">{user.points.toLocaleString()}</span>
                <span className="stat-trend trend-up">
                  <TrendingUp size={14} /> +12% from last week
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Available Cash</span>
                <span className="stat-value">${user.balance_cash.toFixed(2)}</span>
                <span className="stat-trend trend-up">
                  <TrendingUp size={14} /> Ready to redeem
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Items Recycled</span>
                <span className="stat-value">156</span>
                <span className="stat-trend text-dim">Lifetime impact</span>
              </div>
            </div>

            <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
              <div className="card">
                <h3 className="card-title">Recent Activity</h3>
                <div className="table-wrapper">
                   <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                     <thead>
                       <tr style={{ textAlign: 'left', color: 'var(--dash-text-dim)', fontSize: '0.875rem' }}>
                         <th style={{ padding: '1rem 0' }}>Type</th>
                         <th>Machine</th>
                         <th>Date</th>
                         <th>Points</th>
                       </tr>
                     </thead>
                     <tbody>
                       {transactions.map((tx) => (
                         <tr key={tx.id} style={{ borderTop: '1px solid var(--dash-border)', fontSize: '0.9rem' }}>
                           <td style={{ padding: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <div style={{ padding: '4px', background: '#f1f5f9', borderRadius: '4px' }}>
                                <Package size={16} />
                              </div>
                              {tx.item_type.toUpperCase()}
                           </td>
                           <td>Machine #001</td>
                           <td>{new Date(tx.timestamp).toLocaleDateString()}</td>
                           <td style={{ color: 'var(--dash-accent)', fontWeight: 600 }}>+{tx.points_earned}</td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                </div>
                <button style={{ marginTop: '1.5rem', width: '100%', padding: '0.75rem', background: 'transparent', border: '1px solid var(--dash-border)', borderRadius: '8px', cursor: 'pointer', color: 'var(--dash-text-dim)', fontWeight: 500 }}>
                   View All Activity
                </button>
              </div>

              <div className="card">
                <h3 className="card-title">Redeem Rewards</h3>
                <div className="redemption-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   <div className="redeem-option" style={{ padding: '1rem', border: '1px solid var(--dash-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                      <div style={{ padding: '10px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--dash-accent)', borderRadius: '10px' }}>
                         <Banknote size={24} />
                      </div>
                      <div style={{ flex: 1 }}>
                         <div style={{ fontWeight: 600 }}>Convert to Cash</div>
                         <div style={{ fontSize: '0.75rem', color: 'var(--dash-text-dim)' }}>Instant withdrawal to wallet</div>
                      </div>
                      <ArrowRight size={16} color="var(--dash-text-dim)" />
                   </div>

                   <div className="redeem-option" style={{ padding: '1rem', border: '1px solid var(--dash-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                      <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '10px' }}>
                         <Gift size={24} />
                      </div>
                      <div style={{ flex: 1 }}>
                         <div style={{ fontWeight: 600 }}>Gift Vouchers</div>
                         <div style={{ fontSize: '0.75rem', color: 'var(--dash-text-dim)' }}>Amazon, Starbucks & more</div>
                      </div>
                      <ArrowRight size={16} color="var(--dash-text-dim)" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {/* Role Switcher Removed - Auth System Active */}

      {renderRoleDashboard()}

      <style jsx>{`
        .welcome-section { margin-bottom: 2rem; }
        .welcome-section h1 { font-size: 1.875rem; font-weight: 700; margin-bottom: 0.5rem; }
        .welcome-section p { color: var(--dash-text-dim); }
        .redeem-option:hover { border-color: var(--dash-accent) !important; background: #fdfdfd; }
      `}</style>
    </div>
  );
}
