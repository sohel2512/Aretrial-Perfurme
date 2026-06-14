'use client';

import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, ArrowUp, Mail, Check } from 'lucide-react';
import { useState } from 'react';

const footerLinks = {
  Collection: ['All Fragrances', 'New Arrivals', 'Limited Editions', 'Gift Sets', 'Travel Sizes'],
  Experience: ['Fragrance Finder', 'Ingredient Stories', 'The Journal', 'Gift Builder', 'Store Locator'],
  About: ['Our Story', 'The Perfumers', 'Sustainability', 'Press', 'Careers'],
  Support: ['Contact Us', 'Shipping & Returns', 'FAQ', 'Track Order', 'Size Guide'],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      } else {
        setError(data.error || 'Subscription failed');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative border-t border-gold/5">
      {/* Newsletter Section */}
      <div className="border-b border-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-md mx-auto"
          >
            <p className="text-[10px] sm:text-[11px] tracking-luxury text-gold/60 mb-3 sm:mb-4 font-medium">
              Stay Connected
            </p>
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-pearl font-light mb-3 sm:mb-4">
              Enter the World of <span className="text-gold-gradient italic">ARISTIAL</span>
            </h3>
            <p className="text-[11px] sm:text-[12px] text-platinum/30 font-light mb-5 sm:mb-8 px-4">
              Receive exclusive previews, early access to new releases, and invitations to private events.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-0 max-w-sm sm:max-w-md mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold/30" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-charcoal/50 border border-gold/15 border-r-0 px-9 sm:px-12 py-3 sm:py-3.5 text-[11px] sm:text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/30 transition-colors font-light"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-gold px-5 sm:px-6 py-3 sm:py-3.5 text-[9px] sm:text-[10px] whitespace-nowrap disabled:opacity-50 flex items-center gap-1.5"
              >
                {subscribed ? <><Check className="w-3 h-3" /> Subscribed</> : 'Subscribe'}
              </button>
            </form>
            {error && <p className="text-[10px] text-red-400/80 mt-2">{error}</p>}
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <h2 className="font-serif text-xl sm:text-2xl text-gold-gradient tracking-[0.15em] sm:tracking-[0.2em] mb-3 sm:mb-4">
              ARISTIAL
            </h2>
            <p className="text-[10px] sm:text-[11px] text-platinum/30 font-light leading-relaxed mb-4 sm:mb-6 max-w-xs">
              Luxury fragrances crafted for those who leave a lasting impression.
            </p>
            <div className="flex items-center gap-3 sm:gap-4">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Facebook, label: 'Facebook' },
              ].map((social) => (
                <button
                  key={social.label}
                  aria-label={social.label}
                  className="w-8 h-8 sm:w-9 sm:h-9 border border-gold/10 flex items-center justify-center text-platinum/30 hover:text-gold hover:border-gold/30 transition-all duration-300"
                >
                  <social.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="hidden sm:block">
              <h4 className="text-[9px] sm:text-[10px] tracking-luxury text-platinum/50 mb-3 sm:mb-4 font-medium">
                {title}
              </h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[10px] sm:text-[11px] text-platinum/25 hover:text-gold/70 transition-colors duration-300 font-light"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Links (shown only on mobile) */}
        <div className="sm:hidden grid grid-cols-2 gap-6 mt-8 pt-6 border-t border-gold/5">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[9px] tracking-luxury text-platinum/50 mb-2 font-medium">
                {title}
              </h4>
              <ul className="space-y-1.5">
                {links.slice(0, 3).map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[10px] text-platinum/25 hover:text-gold/70 transition-colors font-light">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-[9px] sm:text-[10px] text-platinum/15 font-light text-center sm:text-left">
            © 2025 ARISTIAL. All rights reserved. Crafted with precision.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[9px] sm:text-[10px] text-platinum/15 hover:text-platinum/30 transition-colors font-light"
              >
                {link}
              </a>
            ))}
          </div>
          <button
            onClick={scrollToTop}
            className="w-8 h-8 sm:w-9 sm:h-9 border border-gold/10 flex items-center justify-center text-platinum/20 hover:text-gold hover:border-gold/30 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}