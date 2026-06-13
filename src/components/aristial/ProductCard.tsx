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
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(perfume)}
      className={`group relative cursor-pointer ${
        index === 0 || index === 3 ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <div className={`relative overflow-hidden bg-charcoal/50 border border-gold/5 ${
        index === 0 || index === 3 ? 'aspect-[4/5]' : 'aspect-[3/4]'
      } transition-all duration-700 ${
        isHovered ? 'border-gold/20 gold-glow' : ''
      }`}>
        {/* Background Glow on Hover */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.15 : 0,
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-gradient-radial from-gold/20 to-transparent"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.15) 0%, transparent 70%)',
          }}
        />

        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 group-hover:scale-105 img-shine">
          {!imageError ? (
            <img
              src={perfume.image}
              alt={perfume.name}
              className={`object-contain w-full h-full drop-shadow-2xl transition-all duration-700 ${
                isHovered ? 'drop-shadow-[0_20px_40px_rgba(212,175,55,0.15)]' : ''
              }`}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-32 h-48 bg-gradient-to-b from-gold/10 to-transparent rounded-sm flex items-center justify-center">
              <span className="font-serif text-2xl text-gold/30">{perfume.name.charAt(0)}</span>
            </div>
          )}
        </div>

        {/* Limited Edition Badge */}
        {perfume.isLimited && (
          <div className="absolute top-4 left-4 z-10">
            <div className="bg-burgundy/90 backdrop-blur-sm px-3 py-1.5 border border-burgundy/50">
              <span className="text-[9px] tracking-luxury text-rose-gold font-medium">
                Limited Edition
              </span>
            </div>
          </div>
        )}

        {/* Stock Counter */}
        {perfume.isLimited && perfume.stock < 50 && (
          <div className="absolute top-4 right-4 z-10">
            <div className="glass px-3 py-1.5">
              <span className="text-[9px] tracking-wide text-platinum/60">
                Only <span className="text-gold font-medium">{perfume.stock}</span> left
              </span>
            </div>
          </div>
        )}

        {/* Action Buttons (show on hover) */}
        <motion.div
          initial={false}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 20,
          }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="absolute bottom-0 left-0 right-0 p-4 z-10"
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

        {/* Product Info - Always visible at bottom */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-500 ${
          isHovered ? 'opacity-0' : 'opacity-100'
        }`}>
          <div className="bg-gradient-to-t from-obsidian/90 via-obsidian/60 to-transparent pt-16 pb-2 px-2">
            <p className="text-[9px] tracking-luxury text-gold/60 mb-1 font-medium">
              {perfume.family}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-pearl font-light mb-1">
              {perfume.name}
            </h3>
            <p className="text-[11px] text-platinum/40 font-light italic mb-2">
              {perfume.subtitle}
            </p>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gold font-medium">
                ${perfume.price}
              </p>
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-[10px] ${i < Math.floor(perfume.rating) ? 'text-gold' : 'text-platinum/20'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-[10px] text-platinum/30 ml-1">({perfume.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}