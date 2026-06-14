'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import { signIn } from 'next-auth/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', password: '', name: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'login') {
        const res = await signIn('credentials', {
          email: form.email,
          password: form.password,
          redirect: false,
        });
        if (res?.error) {
          setError('Invalid email or password');
        } else {
          onClose();
          onSuccess?.();
        }
      } else {
        // Register
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Registration failed');
          return;
        }
        // Auto login after register
        const loginRes = await signIn('credentials', {
          email: form.email,
          password: form.password,
          redirect: false,
        });
        if (loginRes?.error) {
          setError('Account created. Please login.');
          setMode('login');
        } else {
          onClose();
          onSuccess?.();
        }
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-obsidian/85 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[310] flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-strong w-full max-w-md relative overflow-hidden"
                 onClick={(e) => e.stopPropagation()}>
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-platinum/40 hover:text-gold transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="p-6 sm:p-8 pb-0">
                <p className="text-[10px] tracking-luxury text-gold/60 mb-2 font-medium">
                  {mode === 'login' ? 'Welcome Back' : 'Join ARISTIAL'}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-pearl font-light mb-1">
                  {mode === 'login' ? (
                    <>Sign <span className="text-gold-gradient italic">In</span></>
                  ) : (
                    <>Create <span className="text-gold-gradient italic">Account</span></>
                  )}
                </h2>
                <p className="text-[11px] text-platinum/30 font-light">
                  {mode === 'login'
                    ? 'Access your collection and orders'
                    : 'Join the world of rare fragrances'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 px-4 py-2.5">
                    <p className="text-[11px] text-red-400">{error}</p>
                  </div>
                )}

                {mode === 'register' && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-charcoal/50 border border-gold/15 px-11 py-3.5 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-charcoal/50 border border-gold/15 px-11 py-3.5 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/30" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full bg-charcoal/50 border border-gold/15 px-11 pr-11 py-3.5 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-platinum/30 hover:text-gold/60 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-gold py-4 text-[11px] flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                  ) : mode === 'login' ? (
                    <>
                      <LogIn className="w-3.5 h-3.5" />
                      Sign In
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-3.5 h-3.5" />
                      Create Account
                    </>
                  )}
                </button>

                <div className="pt-2 text-center">
                  <p className="text-[11px] text-platinum/30">
                    {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                    <button
                      type="button"
                      onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                      className="text-gold/70 hover:text-gold transition-colors"
                    >
                      {mode === 'login' ? 'Create one' : 'Sign in'}
                    </button>
                  </p>
                </div>

                {mode === 'login' && (
                  <div className="pt-2 border-t border-gold/5">
                    <p className="text-[9px] text-platinum/15 text-center font-light">
                      Demo: demo@aristial.com / demo123
                    </p>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}