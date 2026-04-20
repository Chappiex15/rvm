'use client';

import React from 'react';
import { useAuth } from '@/lib/authContext';
import { User, Bell, Shield, Smartphone, ArrowRight } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="settings-page">
      <div className="welcome-section">
        <h1>Account Settings</h1>
        <p>Manage your profile, security, and notification preferences.</p>
      </div>

      <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <div className="settings-nav">
          <div className="card" style={{ padding: '0.5rem' }}>
            {[
              { name: 'Profile', icon: <User size={18} />, active: true },
              { name: 'Notifications', icon: <Bell size={18} /> },
              { name: 'Security', icon: <Shield size={18} /> },
              { name: 'Linked Devices', icon: <Smartphone size={18} /> },
            ].map((item, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                padding: '1rem', 
                borderRadius: '8px', 
                background: item.active ? 'var(--dash-bg)' : 'transparent',
                color: item.active ? 'var(--dash-text-main)' : 'var(--dash-text-dim)',
                fontWeight: item.active ? 600 : 400,
                cursor: 'pointer'
              }}>
                {item.icon}
                {item.name}
              </div>
            ))}
          </div>
        </div>

        <div className="settings-content">
          <div className="card">
            <h3 className="card-title">Public Profile</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--dash-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800 }}>
                    {user?.full_name?.[0] || 'U'}
                  </div>
                  <button className="btn btn-secondary">Change Avatar</button>
               </div>

               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Full Name</label>
                    <input type="text" defaultValue={user?.full_name} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)' }} />
                  </div>
                  <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Email Address</label>
                    <input type="email" defaultValue={user?.email} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)' }} />
                  </div>
               </div>

               <div className="form-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Bio / Corporate Motto</label>
                  <textarea rows={3} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--dash-border)', resize: 'none' }} placeholder="Tell us about your recycling goals..."></textarea>
               </div>

               <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                  <button className="btn btn-secondary">Discard Changes</button>
                  <button className="btn btn-primary">Save Profile</button>
               </div>
            </div>
          </div>

          <div className="card" style={{ border: '1px solid #fee2e2' }}>
             <h3 className="card-title" style={{ color: '#ef4444' }}>Danger Zone</h3>
             <p style={{ fontSize: '0.875rem', color: 'var(--dash-text-dim)', marginBottom: '1.5rem' }}>Once you delete your account, there is no going back. Please be certain.</p>
             <button className="btn" style={{ background: '#fee2e2', color: '#ef4444', fontWeight: 600 }}>Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  );
}
