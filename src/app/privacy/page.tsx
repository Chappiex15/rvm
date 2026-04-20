'use client';

import React from 'react';
import Link from 'next/link';
import '../rvm.css';

export default function PrivacyPage() {
  return (
    <div className="rvm-container" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <header style={{ padding: '2rem 5%' }}>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>WECO <span className="gradient-text">RVM</span></Link>
      </header>
      <section style={{ padding: '4rem 5%', maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title">Privacy <span className="gradient-text">Protocol</span></h1>
        <div style={{ color: 'var(--rvm-text-dim)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           <p>Last Updated: April 2026</p>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>1. Data Collection</h2>
              <p>We collect minimal personal data required for transaction verification and reward distribution. This includes your email, name, and recycling transaction history.</p>
           </div>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>2. Hardware Security</h2>
              <p>Our RVM machines use secure encrypted channels to communicate with the WECO backend. No payment information is stored locally on physical machines.</p>
           </div>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>3. Third-Party Sharing</h2>
              <p>We do not sell your personal data. Aggregated, non-identifiable recycling statistics may be shared with institutional partners for sustainability reporting.</p>
           </div>
        </div>
      </section>
    </div>
  );
}
