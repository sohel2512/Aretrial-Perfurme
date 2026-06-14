'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck, Gift } from 'lucide-react';
import { useCartStore, CartItem } from '@/store/cart-store';
import { Perfume, perfumes as fallbackPerfumes } from '@/lib/perfume-data';
import { useState, useEffect } from 'react';

interface CartDrawerProps {
  onViewDetails: (perfume: Perfume) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ onViewDetails, onCheckout }: CartDrawerProps) {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const [allProducts, setAllProducts] = useState<Perfume[]>([]);
  const total = getTotal();
  const freeShippingThreshold = 500;
  const shippingProgress = Math.min((total / freeShippingThreshold) * 100, 100);
  const isFreeShipping = total >= freeShippingThreshold;
  const remaining = freeShippingThreshold - total;

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.ok ? res.json() : [])
      .then(setAllProducts)
      .catch(() => {});
  }, []);

  const cartIds = items.map((i) => i.id);
  const recommendations = (allProducts.length > 0 ? allProducts : fallbackPerfumes).filter((p) => !cartIds.includes(p.id)).slice(0, 2);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-obsidian/80 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[260] w-full max-w-md glass-strong overflow-y-auto"
            style={{ scrollbarWidth: 'thin' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gold/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gold" />
                <h2 className="font-serif text-xl text-pearl font-light">
                  Your Collection
                </h2>
                <span className="text-[10px] text-platinum/30 bg-charcoal px-2 py-0.5">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-platinum/40 hover:text-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Tracker */}
            <div className="p-6 border-b border-gold/10">
              {isFreeShipping ? (
                <div className="flex items-center gap-2 text-green-400/80">
                  <Truck className="w-4 h-4" />
                  <span className="text-[11px] font-medium">You qualify for complimentary shipping</span>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="w-3.5 h-3.5 text-gold/60" />
                    <span className="text-[11px] text-platinum/50">
                      Add <span className="text-gold">${remaining}</span> more for free shipping
                    </span>
                  </div>
                  <div className="h-[2px] bg-charcoal overflow-hidden rounded-full">
                    <motion.div
                      className="h-full bg-gradient-to-r from-gold/60 to-gold"
                      animate={{ width: `${shippingProgress}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cart Items */}
            <div className="p-6 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    className="flex gap-4 p-3 border border-gold/5 bg-charcoal/20"
                  >
                    <div className="w-16 h-20 flex-shrink-0 flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm text-pearl font-light truncate">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-platinum/30 mt-0.5">{item.size}ml</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="w-6 h-6 border border-gold/15 flex items-center justify-center text-platinum/40 hover:text-gold hover:border-gold/40 transition-all"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-[11px] text-pearl w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="w-6 h-6 border border-gold/15 flex items-center justify-center text-platinum/40 hover:text-gold hover:border-gold/40 transition-all"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                        <p className="text-sm text-gold font-light">
                          ${item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-platinum/20 hover:text-red-400 transition-colors self-start mt-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              {items.length === 0 && (
                <div className="text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-platinum/10 mx-auto mb-4" />
                  <p className="text-sm text-platinum/30 font-light">
                    Your collection is empty
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-4 text-[10px] tracking-wide text-gold/60 hover:text-gold transition-colors"
                  >
                    Explore Fragrances →
                  </button>
                </div>
              )}
            </div>

            {/* Pairs Perfectly With */}
            {recommendations.length > 0 && items.length > 0 && (
              <div className="px-6 pb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Gift className="w-3.5 h-3.5 text-gold/40" />
                  <p className="text-[10px] tracking-luxury text-platinum/40 font-medium">
                    Pairs Perfectly With
                  </p>
                </div>
                <div className="space-y-2">
                  {recommendations.map((perfume) => (
                    <button
                      key={perfume.id}
                      onClick={() => {
                        onViewDetails(perfume);
                        setCartOpen(false);
                      }}
                      className="w-full flex items-center gap-3 p-3 border border-gold/5 hover:border-gold/20 bg-charcoal/10 transition-all text-left"
                    >
                      <div className="w-10 h-12 flex-shrink-0">
                        <img src={perfume.image} alt={perfume.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm text-pearl font-light truncate">{perfume.name}</p>
                        <p className="text-[10px] text-gold">${perfume.price}</p>
                      </div>
                      <ArrowRight className="w-3 h-3 text-platinum/20" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gold/10 p-6 space-y-4 mt-auto">
                <div className="space-y-2">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-platinum/40">Subtotal</span>
                    <span className="text-pearl">${total}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-platinum/40">Shipping</span>
                    <span className={isFreeShipping ? 'text-green-400/80' : 'text-pearl'}>
                      {isFreeShipping ? 'Complimentary' : '$25'}
                    </span>
                  </div>
                  <div className="h-[1px] bg-gold/10" />
                  <div className="flex justify-between">
                    <span className="text-[11px] tracking-wide text-platinum/60 font-medium">Total</span>
                    <span className="text-lg text-gold font-light">
                      ${isFreeShipping ? total : total + 25}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => { setCartOpen(false); onCheckout(); }}
                  className="w-full btn-gold py-4 text-[11px] flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-3 h-3" />
                </button>

                <button
                  onClick={clearCart}
                  className="w-full text-center text-[10px] text-platinum/20 hover:text-platinum/40 transition-colors"
                >
                  Clear Collection
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}