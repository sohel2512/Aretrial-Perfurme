'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, CreditCard, CheckCircle, Loader2 } from 'lucide-react';
import { useCartStore, CartItem } from '@/store/cart-store';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orderNumber: string) => void;
}

export default function CheckoutModal({ isOpen, onClose, onSuccess }: CheckoutModalProps) {
  const { items, getTotal, clearCart } = useCartStore();
  const subtotal = getTotal();
  const shipping = subtotal >= 350 ? 0 : 25;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [form, setForm] = useState({
    email: '', name: '', phone: '', address: '', city: '', country: 'US',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map((item: CartItem) => ({
            productId: item.id,
            productName: item.name,
            productImage: item.image,
            sizeMl: item.size,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Order failed');
        return;
      }

      setOrderNumber(data.id);
      setOrderSuccess(true);
      clearCart();
      onSuccess(data.id);
    } catch {
      setError('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[310] flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="glass-strong w-full max-w-lg my-8 relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={onClose} className="absolute top-4 right-4 text-platinum/40 hover:text-gold transition-colors z-10">
                <X className="w-5 h-5" />
              </button>

              {orderSuccess ? (
                <div className="p-8 sm:p-12 text-center">
                  <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
                  <p className="text-[10px] tracking-luxury text-gold/60 mb-3 font-medium">Order Confirmed</p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-pearl font-light mb-2">
                    Thank You
                  </h2>
                  <p className="text-sm text-platinum/40 mb-6 font-light">
                    Your order <span className="text-gold">{orderNumber}</span> has been placed.
                  </p>
                  <p className="text-[11px] text-platinum/25 mb-8 font-light">
                    A confirmation has been sent to {form.email}.
                  </p>
                  <button onClick={onClose} className="btn-gold px-8 py-3.5 text-[11px]">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="p-6 sm:p-8 pb-0">
                    <p className="text-[10px] tracking-luxury text-gold/60 mb-2 font-medium">Checkout</p>
                    <h2 className="font-serif text-2xl text-pearl font-light">
                      Complete Your <span className="text-gold-gradient italic">Order</span>
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
                    {error && (
                      <div className="bg-red-500/10 border border-red-500/20 px-4 py-2.5">
                        <p className="text-[11px] text-red-400">{error}</p>
                      </div>
                    )}

                    {/* Contact */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <CreditCard className="w-3.5 h-3.5 text-gold/50" />
                        <span className="text-[10px] tracking-luxury text-platinum/50 font-medium">Contact</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="email" required placeholder="Email" value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className="bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                        />
                        <input
                          type="text" placeholder="Phone (optional)" value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                        />
                      </div>
                    </div>

                    {/* Shipping */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-3.5 h-3.5 text-gold/50" />
                        <span className="text-[10px] tracking-luxury text-platinum/50 font-medium">Shipping Address</span>
                      </div>
                      <div className="space-y-3">
                        <input
                          type="text" required placeholder="Full Name" value={form.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          className="w-full bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                        />
                        <input
                          type="text" required placeholder="Street Address" value={form.address}
                          onChange={(e) => updateField('address', e.target.value)}
                          className="w-full bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text" required placeholder="City" value={form.city}
                            onChange={(e) => updateField('city', e.target.value)}
                            className="bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl placeholder:text-platinum/20 focus:outline-none focus:border-gold/40 transition-colors font-light"
                          />
                          <select
                            value={form.country}
                            onChange={(e) => updateField('country', e.target.value)}
                            className="bg-charcoal/50 border border-gold/15 px-4 py-3 text-[12px] text-pearl focus:outline-none focus:border-gold/40 transition-colors font-light"
                          >
                            <option value="US">United States</option>
                            <option value="FR">France</option>
                            <option value="UK">United Kingdom</option>
                            <option value="AE">UAE</option>
                            <option value="JP">Japan</option>
                            <option value="IN">India</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="border-t border-gold/10 pt-4">
                      <p className="text-[10px] tracking-luxury text-platinum/50 font-medium mb-3">Order Summary</p>
                      <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
                        {items.map((item: CartItem) => (
                          <div key={`${item.id}-${item.size}`} className="flex justify-between text-[11px]">
                            <span className="text-platinum/50">{item.name} ({item.size}ml) × {item.quantity}</span>
                            <span className="text-pearl">${item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-1.5 text-[12px]">
                        <div className="flex justify-between"><span className="text-platinum/40">Subtotal</span><span className="text-pearl">${subtotal}</span></div>
                        <div className="flex justify-between"><span className="text-platinum/40">Shipping</span><span className={shipping === 0 ? 'text-green-400/80' : 'text-pearl'}>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span></div>
                        <div className="flex justify-between"><span className="text-platinum/40">Tax</span><span className="text-pearl">${tax}</span></div>
                        <div className="h-[1px] bg-gold/10 my-2" />
                        <div className="flex justify-between text-sm">
                          <span className="text-gold font-medium">Total</span>
                          <span className="text-gold text-lg font-light">${total}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-gold py-4 text-[11px] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>Place Order — ${total}</>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}