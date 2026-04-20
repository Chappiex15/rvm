'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search, Navigation, Info } from 'lucide-react';
import Link from 'next/link';
import '../rvm.css';

export default function FindMachinePage() {
  const machines = [
    { id: 1, name: 'SmartRVM-001', address: 'University Main Cafeteria', distance: '0.2 miles', status: 'Online' },
    { id: 2, name: 'SmartRVM-002', address: 'West Campus Library', distance: '0.5 miles', status: 'Full' },
    { id: 3, name: 'SmartRVM-003', address: 'Downtown Metro Station', distance: '1.1 miles', status: 'Online' },
    { id: 4, name: 'SmartRVM-004', address: 'City Park Entrance', distance: '1.4 miles', status: 'Offline' },
  ];

  return (
    <div className="rvm-container" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <header style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>WECO <span className="gradient-text">RVM</span></Link>
        <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Sign In</Link>
      </header>

      <section style={{ padding: '4rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 className="section-title">Find a <span className="gradient-text">Machine</span></h1>
          <p style={{ color: 'var(--rvm-text-dim)', marginBottom: '3rem', maxWidth: '600px' }}>
            Locate the nearest WECO Reverse Vending Machine and start turning your waste into instant value.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', height: '600px' }}>
            {/* Map Placeholder */}
            <div style={{ background: '#111', borderRadius: '24px', border: '1px solid var(--rvm-border)', position: 'relative', overflow: 'hidden' }}>
               <div style={{ position: 'absolute', inset: 0, opacity: 0.2, background: 'repeating-linear-gradient(45deg, #222, #222 10px, #111 10px, #111 20px)' }}></div>
               <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                  <MapPin size={48} color="var(--rvm-accent)" style={{ margin: '0 auto 1rem' }} />
                  <p style={{ fontWeight: 600 }}>Interactive Map Interface</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--rvm-text-dim)' }}>GPS Navigation Ready</p>
               </div>
            </div>

            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
               <div style={{ position: 'relative', marginBottom: '1rem' }}>
                  <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--rvm-text-dim)' }} />
                  <input type="text" placeholder="Enter your city or zip code" style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: '#111', border: '1px solid var(--rvm-border)', borderRadius: '12px', color: '#fff' }} />
               </div>

               {machines.map((m) => (
                 <motion.div 
                   key={m.id}
                   whileHover={{ x: 5 }}
                   style={{ padding: '1.5rem', background: 'var(--rvm-glass)', borderRadius: '16px', border: '1px solid var(--rvm-border)', cursor: 'pointer' }}
                 >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                       <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{m.name}</h3>
                       <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: m.status === 'Online' ? 'rgba(0,255,136,0.1)' : 'rgba(255,68,68,0.1)', color: m.status === 'Online' ? 'var(--rvm-accent)' : '#ff4444' }}>{m.status}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--rvm-text-dim)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem' }}>
                       <MapPin size={14} /> {m.address}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                       <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{m.distance} away</span>
                       <button style={{ background: 'transparent', border: 'none', color: 'var(--rvm-accent)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' }}>
                          Navigate <Navigation size={14} />
                       </button>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
