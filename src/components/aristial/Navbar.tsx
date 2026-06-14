'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, User, LogOut, Shield, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

interface NavbarProps {
  user: { name: string; email: string; role: string } | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onAdminClick: () => void;
}

export default function Navbar({ user, onLoginClick, onLogoutClick, onAdminClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const itemCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Search API
  useEffect(() => {
    if (!searchQuery.trim()) return;
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/products?search=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const data = await res.json();
          setSearchResults(data.slice(0, 4));
        }
      } catch { /* ignore */ }
      setIsSearching(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const navLinks = [
    { label: 'Collection', href: '#collection' },
    { label: 'Notes', href: '#notes' },
    { label: 'Ingredients', href: '#ingredients' },
    { label: 'Finder', href: '#finder' },
    { label: 'Privé', href: '#membership' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          isScrolled
            ? 'glass-strong py-2.5 sm:py-3'
            : 'bg-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-platinum/80 hover:text-gold transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Left Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] tracking-luxury text-platinum/60 hover:text-gold transition-colors duration-500 font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Logo */}
          <a href="#" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-serif text-2xl md:text-3xl font-light tracking-[0.25em] text-gold-gradient">
              ARISTIAL
            </h1>
          </a>

          {/* Right Nav */}
          <div className="flex items-center gap-4 sm:gap-5">
            {navLinks.slice(3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hidden md:block text-[11px] tracking-luxury text-platinum/60 hover:text-gold transition-colors duration-500 font-medium"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-platinum/60 hover:text-gold transition-colors duration-500"
            >
              <Search className="w-4 h-4" />
            </button>
            <button className="relative text-platinum/60 hover:text-gold transition-colors duration-500">
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-gold text-obsidian text-[8px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={toggleCart}
              className="relative text-platinum/60 hover:text-gold transition-colors duration-500"
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-gold text-obsidian text-[8px] font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-1.5 text-platinum/60 hover:text-gold transition-colors duration-500"
                >
                  <div className="w-6 h-6 rounded-full border border-gold/30 flex items-center justify-center">
                    <span className="text-[9px] text-gold font-medium">{user.name?.charAt(0) || 'U'}</span>
                  </div>
                  <ChevronDown className="w-3 h-3 hidden sm:block" />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 top-full mt-2 w-48 glass-strong border border-gold/10 py-2 z-50"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-gold/5">
                        <p className="text-[11px] text-pearl font-light truncate">{user.name}</p>
                        <p className="text-[9px] text-platinum/30">{user.email}</p>
                      </div>
                      {user.role === 'admin' && (
                        <button
                          onClick={onAdminClick}
                          className="w-full flex items-center gap-2 px-4 py-2.5 text-[11px] text-platinum/60 hover:text-gold hover:bg-gold/5 transition-all"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          Admin Dashboard
                        </button>
                      )}
                      <button
                        onClick={onLogoutClick}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-[11px] text-platinum/60 hover:text-red-400 hover:bg-red-500/5 transition-all"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="text-platinum/60 hover:text-gold transition-colors duration-500"
              >
                <User className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-obsidian/90 backdrop-blur-xl flex items-start justify-center pt-32"
            onClick={() => { setIsSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              className="w-full max-w-2xl mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/60" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search fragrances, notes, collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-charcoal/80 border border-gold/20 rounded-none px-16 py-5 text-lg font-light text-platinum placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
                />
                <button
                  onClick={() => { setIsSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-platinum/40 hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="mt-2 border border-gold/10 glass-strong">
                  {searchResults.map((p: any) => (
                    <a
                      key={p.id}
                      href="#collection"
                      onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center gap-4 p-4 hover:bg-gold/5 transition-colors border-b border-gold/5 last:border-0"
                    >
                      <div className="w-10 h-14 flex-shrink-0">
                        <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="font-serif text-sm text-pearl">{p.name}</p>
                        <p className="text-[10px] text-platinum/30">{p.family}</p>
                      </div>
                      <p className="ml-auto text-sm text-gold">${p.price}</p>
                    </a>
                  ))}
                </div>
              )}

              {!isSearching && searchQuery && searchResults.length === 0 && (
                <p className="text-xs text-platinum/30 mt-4 text-center">No fragrances found</p>
              )}

              {!searchQuery && (
                <p className="text-xs text-muted-foreground mt-4 tracking-wide-luxury">
                  Popular: Noir Absolu, Oud, Rose, Amber
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-obsidian/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-5 right-6 text-platinum/80 hover:text-gold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="font-serif text-3xl text-gold-gradient tracking-[0.2em] mb-4">ARISTIAL</h2>
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-2xl text-platinum/80 hover:text-gold transition-colors tracking-wide"
              >
                {link.label}
              </motion.a>
            ))}
            <div className="flex items-center gap-6 mt-4 pt-6 border-t border-gold/10">
              {user ? (
                <button onClick={() => { setIsMobileMenuOpen(false); onLogoutClick(); }} className="text-sm text-platinum/60 hover:text-gold transition-colors">
                  Sign Out
                </button>
              ) : (
                <button onClick={() => { setIsMobileMenuOpen(false); onLoginClick(); }} className="text-sm text-platinum/60 hover:text-gold transition-colors">
                  Sign In
                </button>
              )}
              {user?.role === 'admin' && (
                <button onClick={() => { setIsMobileMenuOpen(false); onAdminClick(); }} className="text-sm text-platinum/60 hover:text-gold transition-colors">
                  Admin
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}