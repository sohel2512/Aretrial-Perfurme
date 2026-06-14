'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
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
const AuthModal = dynamic(() => import('@/components/aristial/AuthModal'), { ssr: false });
const CheckoutModal = dynamic(() => import('@/components/aristial/CheckoutModal'), { ssr: false });
const AdminDashboard = dynamic(() => import('@/components/aristial/AdminDashboard'), { ssr: false });

export default function Home() {
  const { data: session } = useSession();
  const [products, setProducts] = useState<Perfume[]>([]);
  const [ingredients, setIngredients] = useState<any[]>([]);
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch products and ingredients from API
  useEffect(() => {
    async function fetchData() {
      try {
        const [productsRes, ingredientsRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/ingredients'),
        ]);
        if (productsRes.ok) {
          const data = await productsRes.json();
          setProducts(data);
        }
        if (ingredientsRes.ok) {
          const data = await ingredientsRes.json();
          setIngredients(data);
        }
      } catch {
        // Fallback to static data handled by components
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleViewDetails = useCallback((perfume: Perfume) => {
    setSelectedPerfume(perfume);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPerfume(null), 400);
  }, []);

  const handleAddToCart = useCallback((perfume: Perfume) => {
    import('@/store/cart-store').then(({ useCartStore }) => {
      useCartStore.getState().addItem({
        id: perfume.id,
        name: perfume.name,
        image: perfume.image,
        price: perfume.price,
        size: 50,
      });
    });
  }, []);

  const handleCheckout = useCallback(() => {
    setIsCheckoutOpen(true);
  }, []);

  return (
    <main className="cursor-luxury bg-obsidian min-h-screen">
      <SmoothScroll>
        <CustomCursor />
        <Navbar
          user={session?.user ? {
            name: session.user.name || '',
            email: session.user.email || '',
            role: (session.user as any)?.role || 'customer',
          } : null}
          onLoginClick={() => setIsAuthOpen(true)}
          onLogoutClick={() => signOut()}
          onAdminClick={() => setIsAdminOpen(true)}
        />
        <HeroSection />

        {/* Editorial Marquee */}
        <div className="py-5 sm:py-6 lg:py-8 border-y border-gold/5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-6 sm:gap-8 mr-6 sm:mr-8">
                {(products.length > 0 ? products : ['Noir Absolu', 'Rose Éternelle', 'Ambre Royal', 'Oud Mystique', 'Velours Blanc', 'Sable Doré']).map((name) => (
                  <span key={`${typeof name === 'string' ? name : name.id}-${i}`} className="font-serif text-base sm:text-lg lg:text-xl text-platinum/8 font-light tracking-wide">
                    {typeof name === 'string' ? name : name.name}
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

        <CollectionShowcase
          products={products}
          loading={loading}
          onViewDetails={handleViewDetails}
        />
        <ScentNotes />
        <IngredientStory ingredients={ingredients} />
        <FragranceFinder
          onAddToCart={handleAddToCart}
          onViewDetails={handleViewDetails}
        />
        <MembershipSection />
        <Footer />
        <ProductModal
          perfume={selectedPerfume}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
        <CartDrawer
          onViewDetails={handleViewDetails}
          onCheckout={handleCheckout}
        />
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
        />
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={(orderNumber) => {
            setIsCheckoutOpen(false);
          }}
        />
        <AdminDashboard
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
        />
      </SmoothScroll>
    </main>
  );
}