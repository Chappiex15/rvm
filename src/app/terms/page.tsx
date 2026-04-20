'use client';

import React from 'react';
import Link from 'next/link';
import '../rvm.css';

export default function TermsPage() {
  return (
    <div className="rvm-container" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <header style={{ padding: '2rem 5%' }}>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>WECO <span className="gradient-text">RVM</span></Link>
      </header>
      <section style={{ padding: '4rem 5%', maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title">Terms of <span className="gradient-text">Service</span></h1>
        <div style={{ color: 'var(--rvm-text-dim)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           <p>Last Updated: April 2026</p>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>1. Use of Services</h2>
              <p>By accessing the WECO RVM platform or using our physical vending machines, you agree to comply with all applicable local and international recycling regulations.</p>
           </div>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>2. Reward System</h2>
              <p>Points and cash values are determined by the machine sensors at the time of deposit. WECO reserves the right to adjust reward rates based on market conditions for recycled materials.</p>
           </div>
           <div>
              <h2 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '1rem' }}>3. Prohibited Items</h2>
              <p>Inserting non-recyclable items, hazardous materials, or attempting to manipulate the machine sensors will result in immediate account termination and potential legal action.</p>
           </div>
        </div>
      </section>
    </div>
  );
}
