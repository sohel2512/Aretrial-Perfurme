'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Perfume } from '@/lib/perfume-data';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

interface ProductCardProps {
  perfume: Perfume;
  index: number;
  onViewDetails: (perfume: Perfume) => void;
}

export default function ProductCard({ perfume, index, onViewDetails }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.items.includes(perfume.id));

  const isLarge = index === 0 || index === 3;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: perfume.id,
      name: perfume.name,
      image: perfume.image,
      price: perfume.price,
      size: 50,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(perfume.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(perfume)}
      className={`group relative cursor-pointer ${
        isLarge ? 'sm:col-span-2 sm:row-span-2' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-charcoal/50 border border-gold/5 ${
          isLarge ? 'aspect-[3/4] sm:aspect-[4/5]' : 'aspect-[3/4]'
        } transition-all duration-700 ${
          isHovered ? 'border-gold/20 gold-glow' : ''
        }`}
      >
        {/* Background Glow on Hover */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.2 : 0,
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.2) 0%, transparent 70%)',
          }}
        />

        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 transition-transform duration-700 group-hover:scale-105 img-shine">
          {!imageError ? (
            <img
              src={perfume.image}
              alt={perfume.name}
              className="object-contain w-full h-full drop-shadow-2xl transition-all duration-700"
              style={{
                filter: isHovered ? 'drop-shadow(0 20px 40px rgba(212,175,55,0.15))' : undefined,
              }}
              onError={() => setImageError(true)}
              loading="lazy"
              draggable={false}
            />
          ) : (
            <div className="w-24 h-32 sm:w-32 sm:h-48 bg-gradient-to-b from-gold/10 to-transparent rounded-sm flex items-center justify-center">
              <span className="font-serif text-xl sm:text-2xl text-gold/30">{perfume.name.charAt(0)}</span>
            </div>
          )}
        </div>

        {/* Limited Edition Badge */}
        {perfume.isLimited && (
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
            <div className="bg-burgundy/90 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 border border-burgundy/50">
              <span className="text-[8px] sm:text-[9px] tracking-luxury text-rose-gold font-medium">
                Limited Edition
              </span>
            </div>
          </div>
        )}

        {/* Stock Counter */}
        {perfume.isLimited && perfume.stock < 50 && (
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10">
            <div className="glass px-2 sm:px-3 py-1 sm:py-1.5">
              <span className="text-[8px] sm:text-[9px] tracking-wide text-platinum/60">
                Only <span className="text-gold font-medium">{perfume.stock}</span> left
              </span>
            </div>
          </div>
        )}

        {/* Action Buttons - show on hover (desktop) / always on mobile */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 16,
          }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 z-10 sm:hidden"
        >
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-gold py-2.5 text-[10px] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3 h-3" />
              Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${
                isInWishlist
                  ? 'bg-gold/20 border-gold/50 text-gold'
                  : 'bg-charcoal/80 border-gold/20 text-platinum/60'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-gold' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* Desktop hover actions */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 20,
          }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="absolute bottom-0 left-0 right-0 p-4 z-10 hidden sm:block"
        >
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn-gold py-2.5 text-[10px] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-3 h-3" />
              Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${
                isInWishlist
                  ? 'bg-gold/20 border-gold/50 text-gold'
                  : 'bg-charcoal/80 border-gold/20 text-platinum/60 hover:text-gold hover:border-gold/50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-gold' : ''}`} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onViewDetails(perfume); }}
              className="w-10 h-10 border border-gold/20 bg-charcoal/80 flex items-center justify-center text-platinum/60 hover:text-gold hover:border-gold/50 transition-all duration-300"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Product Info - Always visible */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 sm:p-4 transition-opacity duration-500 pointer-events-none ${
            isHovered ? 'opacity-0 sm:opacity-0' : 'opacity-100'
          }`}
        >
          <div className="bg-gradient-to-t from-obsidian/95 via-obsidian/70 to-transparent pt-12 sm:pt-16 pb-1 sm:pb-2 px-1 sm:px-2">
            <p className="text-[8px] sm:text-[9px] tracking-luxury text-gold/60 mb-0.5 sm:mb-1 font-medium">
              {perfume.family}
            </p>
            <h3 className={`font-serif text-lg sm:text-xl lg:text-2xl text-pearl font-light mb-0.5 sm:mb-1 ${
              isLarge ? 'text-xl sm:text-2xl' : ''
            }`}>
              {perfume.name}
            </h3>
            <p className="text-[10px] sm:text-[11px] text-platinum/40 font-light italic mb-1.5 sm:mb-2 hidden xs:block">
              {perfume.subtitle}
            </p>
            <div className="flex items-center justify-between">
              <p className="text-xs sm:text-sm text-gold font-medium">
                ${perfume.price}
              </p>
              <div className="flex items-center gap-0.5 sm:gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-[9px] sm:text-[10px] ${i < Math.floor(perfume.rating) ? 'text-gold' : 'text-platinum/20'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-[9px] sm:text-[10px] text-platinum/30 ml-0.5 sm:ml-1">({perfume.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}