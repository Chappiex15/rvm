'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/authContext';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Shield, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import '../rvm.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const success = await login(email, password);
    if (success) {
      router.push('/dashboard');
    } else {
      setError('Invalid credentials. Hint: use any mock email and pass123');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rvm-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center, #111 0%, #000 100%)' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="login-card"
        style={{ 
          background: 'rgba(255, 255, 255, 0.03)', 
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '3rem',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '450px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="logo" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            WECO <span className="gradient-text">RVM</span>
          </div>
          <p style={{ color: 'var(--rvm-text-dim)', fontSize: '0.9rem' }}>Secure Ecosystem Access</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--rvm-text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--rvm-text-dim)' }} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@wecorvm.com"
                required
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '12px',
                  color: '#fff',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--rvm-text-dim)', textTransform: 'uppercase', letterSpacing: '1px' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--rvm-text-dim)' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ 
                  width: '100%', 
                  padding: '1rem 1rem 1rem 3rem', 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '12px',
                  color: '#fff',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          {error && <div style={{ color: '#ff4444', fontSize: '0.8rem', textAlign: 'center' }}>{error}</div>}

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn btn-primary" 
            style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : 'Sign In'} <ArrowRight size={18} />
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--rvm-text-dim)' }}>
          Don't have an account? <Link href="/register" style={{ color: 'var(--rvm-accent)', textDecoration: 'none' }}>Register Machine</Link>
        </div>

        {/* Mock Info */}
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0,255,136,0.05)', borderRadius: '12px', border: '1px solid rgba(0,255,136,0.1)' }}>
           <p style={{ fontSize: '0.7rem', color: 'var(--rvm-accent)', marginBottom: '0.5rem' }}><strong>Mock Accounts (Pass: pass123)</strong></p>
           <div style={{ fontSize: '0.65rem', color: 'var(--rvm-text-dim)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <span>user@wecorvm.com</span>
              <span>isp@wecorvm.com</span>
              <span>institution@wecorvm.com</span>
              <span>admin@wecorvm.com</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
