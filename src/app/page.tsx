'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback } from 'react';
import { Perfume } from '@/lib/perfume-data';

const SmoothScroll = dynamic(() => import('@/components/aristial/SmoothScroll'), { ssr: false });
const CustomCursor = dynamic(() => import('@/components/aristial/CustomCursor'), { ssr: false });
const Navbar = dynamic(() => import('@/components/aristial/Navbar'), { ssr: false });
const HeroSection = dynamic(() => import('@/components/aristial/HeroSection'), { ssr: false });
const CollectionShowcase = dynamic(() => import('@/components/aristial/CollectionShowcase'), { ssr: false });
const ScentNotes = dynamic(() => import('@/components/aristial/ScentNotes'), { ssr: false });
const IngredientStory = dynamic(() => import('@/components/aristial/IngredientStory'), { ssr: false });
const FragranceFinder = dynamic(() => import('@/components/aristial/FragranceFinder'), { ssr: false });
const ProductModal = dynamic(() => import('@/components/aristial/ProductModal'), { ssr: false });
const CartDrawer = dynamic(() => import('@/components/aristial/CartDrawer'), { ssr: false });
const MembershipSection = dynamic(() => import('@/components/aristial/MembershipSection'), { ssr: false });
const Footer = dynamic(() => import('@/components/aristial/Footer'), { ssr: false });

export default function Home() {
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = useCallback((perfume: Perfume) => {
    setSelectedPerfume(perfume);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPerfume(null), 400);
  }, []);

  return (
    <main className="cursor-luxury bg-obsidian min-h-screen">
      <SmoothScroll>
        <CustomCursor />
        <Navbar />
        <HeroSection />

        {/* Editorial Marquee */}
        <div className="py-5 sm:py-6 lg:py-8 border-y border-gold/5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-6 sm:gap-8 mr-6 sm:mr-8">
                {['Noir Absolu', 'Rose Éternelle', 'Ambre Royal', 'Oud Mystique', 'Velours Blanc', 'Sable Doré'].map((name) => (
                  <span key={`${name}-${i}`} className="font-serif text-base sm:text-lg lg:text-xl text-platinum/8 font-light tracking-wide">
                    {name}
                    <span className="text-gold/15 ml-6 sm:ml-8">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <style jsx>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
        </div>

        <CollectionShowcase onViewDetails={handleViewDetails} />
        <ScentNotes />
        <IngredientStory />
        <FragranceFinder
          onAddToCart={(perfume) => {
            import('@/store/cart-store').then(({ useCartStore }) => {
              useCartStore.getState().addItem({
                id: perfume.id,
                name: perfume.name,
                image: perfume.image,
                price: perfume.price,
                size: 50,
              });
            });
          }}
          onViewDetails={handleViewDetails}
        />
        <MembershipSection />
        <Footer />
        <ProductModal
          perfume={selectedPerfume}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
        <CartDrawer onViewDetails={handleViewDetails} />
      </SmoothScroll>
    </main>
  );
}