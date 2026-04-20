'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Recycle, 
  Coins, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Cpu, 
  ArrowRight,
  Droplets,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import './rvm.css';

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

export default function RVMHome() {
  return (
    <div className="rvm-container">
      {/* Navigation */}
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        zIndex: 1000, 
        padding: '1.5rem 5%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'rgba(10, 10, 10, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--rvm-border)'
      }}>
        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
          WECO <span className="gradient-text">RVM</span>
        </div>
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link href="/find" style={{ color: 'var(--rvm-text-dim)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Find Machine</Link>
          <Link href="/about" style={{ color: 'var(--rvm-text-dim)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>About</Link>
          <Link href="/contact" style={{ color: 'var(--rvm-text-dim)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Contact</Link>
          <Link href="/login" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>
            Login Dashboard
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="rvm-hero">
        <div className="hero-content">
          <Reveal>
            <span className="badge">Future of Recycling</span>
            <h1 className="hero-title">Turn Waste into <span className="gradient-text">Value</span></h1>
            <p className="hero-subtitle">
              Deposit your plastic bottles and cans into our smart Reverse Vending Machines (RVM) 
              and earn instant rewards. Simple, smart, and sustainable.
            </p>
            <div className="hero-actions">
              <Link href="/find" className="btn btn-primary">
                Find a Machine <MapPin size={18} />
              </Link>
              <Link href="/login" className="btn btn-secondary">
                Login Dashboard <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-visual" style={{ position: 'relative' }}>
           {/* Background Glow */}
           <div style={{ 
             position: 'absolute', 
             width: '500px', 
             height: '500px', 
             background: 'var(--rvm-accent)', 
             filter: 'blur(150px)', 
             opacity: 0.15,
             top: '50%',
             left: '50%',
             transform: 'translate(-50%, -50%)',
             zIndex: -1
           }}></div>
           
           {/* RVM Visual Placeholder */}
           <div className="rvm-mockup">
             <div className="rvm-screen">
               <span className="pulse">Ready to Recycle</span>
             </div>
             <div className="rvm-intake"></div>
             <div className="rvm-output"></div>
           </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="rvm-how-it-works">
        <Reveal>
          <h2 className="section-title">How It Works</h2>
        </Reveal>
        <div className="steps-grid">
          {[
            { step: 1, icon: <Recycle />, title: "Insert Item", desc: "Place your plastic bottle or aluminum can into the intake port." },
            { step: 2, icon: <ShieldCheck />, title: "Smart Scan", desc: "AI-powered sensors verify the material and barcode instantly." },
            { step: 3, icon: <Zap />, title: "Earn Rewards", desc: "Points are credited to your account or issued as cash vouchers." },
            { step: 4, icon: <Coins />, title: "Redeem Value", desc: "Convert your points to cash, shopping vouchers, or donations." }
          ].map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.1}>
              <div className="step-card">
                <div className="step-number">{item.step}</div>
                <div className="step-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stakeholders Section */}
      <section className="rvm-stakeholders">
        <div className="content-box">
          <Reveal>
            <h2 className="section-title">An Ecosystem Built for Impact</h2>
            <p className="section-desc">Connecting communities, businesses, and technology for a cleaner planet.</p>
          </Reveal>
          <div className="stakeholder-cards">
            <div className="s-card">
              <h3>ISP (Operators)</h3>
              <p>Own and manage machine networks, handle material collection, and drive profitability through circular economy.</p>
            </div>
            <div className="s-card">
              <h3>Institutions</h3>
              <p>Host machines in high-traffic premises, boosting sustainability ratings and providing value to visitors.</p>
            </div>
            <div className="s-card">
              <h3>WECO Engineering</h3>
              <p>The backend powerhouse providing smart hardware, real-time monitoring, and recycling pipeline management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="rvm-features">
        <div className="features-grid">
          <div className="feature-text">
            <Reveal>
              <h2 className="section-title">Smart Features for a Modern Era</h2>
              <ul className="feature-list">
                <li><TrendingUp size={20} /> <strong>Real-time Tracking:</strong> Monitor your earnings and machine status in real-time.</li>
                <li><Cpu size={20} /> <strong>AI Validation:</strong> Highly accurate material detection system.</li>
                <li><Coins size={20} /> <strong>Flexible Rewards:</strong> Multi-currency support (Points, Cash, Vouchers).</li>
                <li><Droplets size={20} /> <strong>Health Monitoring:</strong> Automated alerts for maintenance and fill levels.</li>
              </ul>
            </Reveal>
          </div>
          <div className="feature-visual">
             {/* Dynamic Dashboard UI Mockup */}
             <div className="dashboard-preview">
                <div className="chart-bar h-32"></div>
                <div className="chart-bar h-48"></div>
                <div className="chart-bar h-24"></div>
             </div>
          </div>
        </div>
      </section>

      {/* Machine Showcase */}
      <section className="rvm-showcase">
        <Reveal>
          <h2 className="section-title text-center">Engineered for Excellence</h2>
          <div className="machine-display">
             <div className="machine-label left-1">Intake Sensor</div>
             <div className="machine-label right-1">Touch Interface</div>
             <div className="machine-label bottom-1">Rejection Port</div>
             <div className="machine-center-piece">
                <Recycle size={120} strokeWidth={1} className="op-2" />
             </div>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="rvm-footer">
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
