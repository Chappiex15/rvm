'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Send } from 'lucide-react';
import Link from 'next/link';
import '../rvm.css';

export default function ContactPage() {
  return (
    <div className="rvm-container" style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <header style={{ padding: '2rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="logo" style={{ textDecoration: 'none' }}>WECO <span className="gradient-text">RVM</span></Link>
        <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Sign In</Link>
      </header>

      <section style={{ padding: '6rem 5%', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 className="section-title">Get in <span className="gradient-text">Touch</span></h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', marginTop: '4rem' }}>
           {/* Info */}
           <div>
              <div style={{ marginBottom: '3rem' }}>
                 <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Support Channels</h2>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--rvm-text-dim)' }}>
                       <div style={{ padding: '10px', background: 'var(--rvm-glass)', borderRadius: '10px', color: 'var(--rvm-accent)' }}><Mail size={20} /></div>
                       <div>
                          <div style={{ fontWeight: 600, color: '#fff' }}>Email Support</div>
                          <div>support@wecorvm.com</div>
                       </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--rvm-text-dim)' }}>
                       <div style={{ padding: '10px', background: 'var(--rvm-glass)', borderRadius: '10px', color: 'var(--rvm-accent)' }}><Phone size={20} /></div>
                       <div>
                          <div style={{ fontWeight: 600, color: '#fff' }}>Technical Hotline</div>
                          <div>+966 11 234 5678</div>
                       </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--rvm-text-dim)' }}>
                       <div style={{ padding: '10px', background: 'var(--rvm-glass)', borderRadius: '10px', color: 'var(--rvm-accent)' }}><MapPin size={20} /></div>
                       <div>
                          <div style={{ fontWeight: 600, color: '#fff' }}>Global HQ</div>
                          <div>Digital City, Riyadh, KSA</div>
                       </div>
                    </div>
                 </div>
              </div>

              <div style={{ padding: '2rem', background: 'var(--rvm-glass)', borderRadius: '24px', border: '1px solid var(--rvm-border)' }}>
                 <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageSquare size={18} color="var(--rvm-accent)" /> ISP Inquiries</h3>
                 <p style={{ fontSize: '0.85rem', color: 'var(--rvm-text-dim)', lineHeight: 1.6 }}>
                    Interested in becoming an operator? Our team provides complete hardware financing and logistics support.
                 </p>
              </div>
           </div>

           {/* Form */}
           <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--rvm-glass)', padding: '3rem', borderRadius: '32px', border: '1px solid var(--rvm-border)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                 <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>First Name</label>
                    <input type="text" placeholder="John" style={{ width: '100%', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--rvm-border)', borderRadius: '8px', color: '#fff' }} />
                 </div>
                 <div className="form-group">
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Last Name</label>
                    <input type="text" placeholder="Doe" style={{ width: '100%', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--rvm-border)', borderRadius: '8px', color: '#fff' }} />
                 </div>
              </div>
              <div className="form-group">
                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Work Email</label>
                 <input type="email" placeholder="john@company.com" style={{ width: '100%', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--rvm-border)', borderRadius: '8px', color: '#fff' }} />
              </div>
              <div className="form-group">
                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Subject</label>
                 <select style={{ width: '100%', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--rvm-border)', borderRadius: '8px', color: '#fff' }}>
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>ISP Partnership</option>
                    <option>Institution Hosting</option>
                 </select>
              </div>
              <div className="form-group">
                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Message</label>
                 <textarea rows={5} placeholder="How can we help you?" style={{ width: '100%', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--rvm-border)', borderRadius: '8px', color: '#fff', resize: 'none' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '1rem' }}>
                 Send Message <Send size={18} />
              </button>
           </form>
        </div>
      </section>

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
