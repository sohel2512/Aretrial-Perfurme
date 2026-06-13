'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Perfume } from '@/lib/perfume-data';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

interface ProductModalProps {
  perfume: Perfume | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ perfume, isOpen, onClose }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<number>(50);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);

  if (!perfume) return null;

  const isInWishlist = useWishlistStore.getState().items.includes(perfume.id);
  const sizeOption = perfume.sizes.find((s) => s.ml === selectedSize) || perfume.sizes[0];
  const totalPrice = sizeOption.price * quantity;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: perfume.id,
        name: perfume.name,
        image: perfume.image,
        price: sizeOption.price,
        size: selectedSize,
      });
    }
    onClose();
  };

  const dnaLabels = [
    { key: 'freshness' as const, label: 'Freshness' },
    { key: 'sweetness' as const, label: 'Sweetness' },
    { key: 'projection' as const, label: 'Projection' },
    { key: 'longevity' as const, label: 'Longevity' },
    { key: 'sophistication' as const, label: 'Sophistication' },
    { key: 'intensity' as const, label: 'Intensity' },
  ];

  // Radar chart SVG generator
  const radarPoints = dnaLabels.map((item, i) => {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    const value = (perfume.dna[item.key] / 100) * 80;
    return {
      x: 120 + Math.cos(angle) * value,
      y: 120 + Math.sin(angle) * value,
    };
  });

  const radarGrid = [20, 40, 60, 80, 100];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-5xl max-h-[95dvh] overflow-y-auto glass-strong sm:rounded-sm"
            onClick={(e) => e.stopPropagation()}
            style={{ scrollbarWidth: 'thin' }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-platinum/40 hover:text-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left: Image Gallery */}
              <div className="relative p-6 sm:p-8 md:p-12 flex items-center justify-center bg-charcoal/30 min-h-[280px] sm:min-h-[350px] md:min-h-[450px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="relative"
                >
                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="max-w-[200px] sm:max-w-[260px] max-h-[280px] sm:max-h-[340px] object-contain drop-shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gold/5 rounded-full blur-[80px]" />
                </motion.div>

                {/* Limited Badge */}
                {perfume.isLimited && (
                  <div className="absolute top-6 left-6">
                    <div className="bg-burgundy/90 px-3 py-1.5 border border-burgundy/50">
                      <span className="text-[9px] tracking-luxury text-rose-gold font-medium">
                        Limited Edition · {perfume.stock} Remaining
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Product Info */}
              <div className="p-5 sm:p-8 md:p-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <p className="text-[10px] tracking-luxury text-gold/60 mb-2 font-medium">
                    {perfume.family}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-pearl font-light mb-1">
                    {perfume.name}
                  </h2>
                  <p className="text-sm text-platinum/40 italic mb-4">
                    {perfume.subtitle}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(perfume.rating)
                              ? 'text-gold fill-gold'
                              : 'text-platinum/20'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-platinum/40">
                      {perfume.rating} ({perfume.reviews} reviews)
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[13px] text-platinum/50 font-light leading-relaxed mb-6">
                    {perfume.description}
                  </p>

                  {/* Size Selection */}
                  <div className="mb-6">
                    <p className="text-[10px] tracking-luxury text-platinum/40 mb-3 font-medium">
                      Select Size
                    </p>
                    <div className="flex gap-3">
                      {perfume.sizes.map((size) => (
                        <button
                          key={size.ml}
                          onClick={() => setSelectedSize(size.ml)}
                          className={`px-4 py-2.5 border text-[11px] transition-all duration-300 ${
                            selectedSize === size.ml
                              ? 'border-gold/50 bg-gold/10 text-gold'
                              : 'border-gold/10 text-platinum/50 hover:border-gold/30'
                          }`}
                        >
                          {size.ml}ml
                          <span className="block text-[9px] mt-0.5 opacity-60">
                            ${size.price}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mb-6">
                    <p className="text-[10px] tracking-luxury text-platinum/40 mb-3 font-medium">
                      Quantity
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gold/20">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="w-10 h-10 flex items-center justify-center text-platinum/50 hover:text-gold transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 h-10 flex items-center justify-center text-sm text-pearl">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-platinum/50 hover:text-gold transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xl text-gold font-light">
                        ${totalPrice}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mb-8">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 btn-gold py-3.5 text-[11px] flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(perfume.id)}
                      className={`w-12 h-12 border flex items-center justify-center transition-all duration-300 ${
                        isInWishlist
                          ? 'border-gold/50 text-gold bg-gold/10'
                          : 'border-gold/20 text-platinum/50 hover:text-gold'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-gold' : ''}`} />
                    </button>
                  </div>

                  {/* Fragrance Notes Timeline */}
                  <div className="mb-8">
                    <p className="text-[10px] tracking-luxury text-platinum/40 mb-4 font-medium">
                      Fragrance Evolution
                    </p>
                    <div className="relative pl-6">
                      {/* Timeline line */}
                      <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-gold/40 via-rose-gold/40 to-gold/20" />

                      <div className="space-y-4">
                        <div className="relative">
                          <div className="absolute -left-6 top-1 w-[15px] h-[15px] rounded-full border border-gold/50 bg-obsidian flex items-center justify-center">
                            <div className="w-[5px] h-[5px] rounded-full bg-gold" />
                          </div>
                          <p className="text-[10px] tracking-luxury text-gold/60 mb-1">Opening · 0-30 min</p>
                          <p className="text-[12px] text-platinum/50 font-light">
                            {perfume.notes.top.join(', ')}
                          </p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-6 top-1 w-[15px] h-[15px] rounded-full border border-rose-gold/50 bg-obsidian flex items-center justify-center">
                            <div className="w-[5px] h-[5px] rounded-full bg-rose-gold" />
                          </div>
                          <p className="text-[10px] tracking-luxury text-rose-gold/60 mb-1">Heart · 30min - 4h</p>
                          <p className="text-[12px] text-platinum/50 font-light">
                            {perfume.notes.heart.join(', ')}
                          </p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-6 top-1 w-[15px] h-[15px] rounded-full border border-gold/30 bg-obsidian flex items-center justify-center">
                            <div className="w-[5px] h-[5px] rounded-full bg-gold/60" />
                          </div>
                          <p className="text-[10px] tracking-luxury text-gold/40 mb-1">Dry Down · 4h+</p>
                          <p className="text-[12px] text-platinum/50 font-light">
                            {perfume.notes.base.join(', ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fragrance DNA Radar */}
                  <div>
                    <p className="text-[10px] tracking-luxury text-platinum/40 mb-4 font-medium">
                      Fragrance DNA
                    </p>
                    <div className="flex justify-center">
                      <svg width="240" height="240" viewBox="0 0 240 240">
                        {/* Grid */}
                        {radarGrid.map((level) => (
                          <polygon
                            key={level}
                            points={Array.from({ length: 6 }, (_, i) => {
                              const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                              const r = (level / 100) * 80;
                              return `${120 + Math.cos(angle) * r},${120 + Math.sin(angle) * r}`;
                            }).join(' ')}
                            fill="none"
                            stroke="rgba(212,175,55,0.08)"
                            strokeWidth="1"
                          />
                        ))}
                        {/* Axis lines */}
                        {Array.from({ length: 6 }, (_, i) => {
                          const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                          return (
                            <line
                              key={i}
                              x1="120"
                              y1="120"
                              x2={120 + Math.cos(angle) * 80}
                              y2={120 + Math.sin(angle) * 80}
                              stroke="rgba(212,175,55,0.08)"
                              strokeWidth="1"
                            />
                          );
                        })}
                        {/* Data */}
                        <motion.polygon
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                          points={radarPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                          fill="rgba(212,175,55,0.1)"
                          stroke="rgba(212,175,55,0.6)"
                          strokeWidth="1.5"
                        />
                        {/* Data points */}
                        {radarPoints.map((p, i) => (
                          <motion.circle
                            key={i}
                            initial={{ r: 0 }}
                            animate={{ r: 3 }}
                            transition={{ delay: 0.6 + i * 0.05 }}
                            cx={p.x}
                            cy={p.y}
                            fill="#D4AF37"
                          />
                        ))}
                        {/* Labels */}
                        {dnaLabels.map((item, i) => {
                          const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                          const labelR = 98;
                          return (
                            <text
                              key={item.key}
                              x={120 + Math.cos(angle) * labelR}
                              y={120 + Math.sin(angle) * labelR}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="text-[8px] fill-platinum/40 font-light"
                              style={{ fontSize: '8px' }}
                            >
                              {item.label}
                            </text>
                          );
                        })}
                      </svg>
                    </div>
                  </div>

                  {/* Story */}
                  <div className="mt-8 pt-8 border-t border-gold/10">
                    <p className="text-[10px] tracking-luxury text-gold/40 mb-3 font-medium">
                      The Story
                    </p>
                    <p className="text-[12px] text-platinum/35 font-light leading-relaxed italic">
                      {perfume.story}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}