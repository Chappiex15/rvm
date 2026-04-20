'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Users, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import '../rvm.css';

export default function AboutPage() {
  return (
    <div className="rvm-container" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <header style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>WECO <span className="gradient-text">RVM</span></Link>
        <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Sign In</Link>
      </header>

      <section style={{ padding: '8rem 5%', maxWidth: '1000px', margin: '0 auto' }}>
        <h1 className="section-title">Our <span className="gradient-text">Mission</span></h1>
        <p style={{ fontSize: '1.5rem', lineHeight: 1.6, color: 'var(--rvm-text-dim)', marginBottom: '4rem', fontWeight: 300 }}>
          WECO RVM is at the forefront of the circular economy. We believe that technology can bridge the gap between waste management and human incentive.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
           <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Target color="var(--rvm-accent)" /> Vision 2030 Aligned
              </h2>
              <p style={{ color: 'var(--rvm-text-dim)', lineHeight: 1.8 }}>
                 Our ecosystem is designed to support regional sustainability goals, reducing landfill waste and promoting responsible recycling practices through state-of-the-art engineering.
              </p>
           </div>
           <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Users color="var(--rvm-accent)" /> Community First
              </h2>
              <p style={{ color: 'var(--rvm-text-dim)', lineHeight: 1.8 }}>
                 By rewarding individuals for their recycling efforts, we create a positive feedback loop that benefits the environment and the local economy simultaneously.
              </p>
           </div>
        </div>

        <div style={{ marginTop: '6rem', padding: '4rem', background: 'var(--rvm-glass)', borderRadius: '32px', border: '1px solid var(--rvm-border)', textAlign: 'center' }}>
           <ShieldCheck size={64} color="var(--rvm-accent)" style={{ margin: '0 auto 2rem' }} />
           <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Engineering Excellence</h2>
           <p style={{ color: 'var(--rvm-text-dim)', maxWidth: '700px', margin: '0 auto' }}>
             WECO RVM hardware and software are developed by Widmanstätten Engineering Corporation, ensuring the highest standards of reliability, data security, and hardware durability.
           </p>
        </div>
      </section>

      <footer className="rvm-footer" style={{ marginTop: '4rem' }}>
        <div className="footer-links">
           <Link href="/about">About</Link>
           <Link href="/contact">Contact</Link>
           <Link href="/terms">Terms</Link>
           <Link href="/privacy">Privacy</Link>
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} WECO RVM Ecosystem. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
