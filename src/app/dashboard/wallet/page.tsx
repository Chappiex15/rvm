'use client';

import React from 'react';
import { useAuth } from '@/lib/authContext';
import { mockRvmProfiles } from '@/lib/mockRvmData';
import { Wallet, CreditCard, Gift, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function WalletPage() {
  const { user } = useAuth();
  const profile = mockRvmProfiles.find(p => p.id === user?.id) || mockRvmProfiles[0];

  return (
    <div className="wallet-page">
      <div className="welcome-section">
        <h1>Financial Overview</h1>
        <p>Manage your points and convert them to real value.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{ background: 'var(--dash-sidebar-bg)', color: '#fff' }}>
          <span className="stat-label" style={{ color: 'rgba(255,255,255,0.6)' }}>Total Balance</span>
          <span className="stat-value">${profile.balance_cash.toFixed(2)}</span>
          <span className="stat-trend trend-up"><TrendingUp size={14} /> Ready for withdrawal</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Points</span>
          <span className="stat-value">{profile.points.toLocaleString()}</span>
          <span className="stat-trend" style={{ color: 'var(--dash-accent)' }}>~ ${(profile.points / 100).toFixed(2)} Estimated Value</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Items Recycled</span>
          <span className="stat-value">156</span>
          <span className="stat-trend">Impact Level 4</span>
        </div>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 className="card-title">Withdrawal Options</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ padding: '1.5rem', border: '1px solid var(--dash-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <CreditCard color="var(--dash-accent)" />
                  <div>
                     <div style={{ fontWeight: 600 }}>Bank Transfer</div>
                     <div style={{ fontSize: '0.8rem', color: 'var(--dash-text-dim)' }}>2-3 business days</div>
                  </div>
               </div>
               <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Withdraw</button>
            </div>
            <div style={{ padding: '1.5rem', border: '1px solid var(--dash-border)', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <Gift color="#3b82f6" />
                  <div>
                     <div style={{ fontWeight: 600 }}>Digital Gift Cards</div>
                     <div style={{ fontSize: '0.8rem', color: 'var(--dash-text-dim)' }}>Instant delivery</div>
                  </div>
               </div>
               <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Redeem</button>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Recent Payouts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { desc: 'Cash Withdrawal', date: '2026-04-15', amount: '-$25.00', status: 'Completed' },
              { desc: 'Points Conversion', date: '2026-04-10', amount: '+$5.50', status: 'Added' },
              { desc: 'Amazon Voucher', date: '2026-04-02', amount: '-$10.00', status: 'Sent' },
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: i < 2 ? '1px solid var(--dash-border)' : 'none' }}>
                <div>
                   <div style={{ fontWeight: 600 }}>{p.desc}</div>
                   <div style={{ fontSize: '0.75rem', color: 'var(--dash-text-dim)' }}>{p.date}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                   <div style={{ fontWeight: 700, color: p.amount.startsWith('+') ? 'var(--dash-accent)' : '#ef4444' }}>{p.amount}</div>
                   <div style={{ fontSize: '0.7rem', color: 'var(--dash-text-dim)' }}>{p.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
