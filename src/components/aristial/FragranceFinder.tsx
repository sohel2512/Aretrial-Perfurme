'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizQuestions, getRecommendations, perfumes, Perfume } from '@/lib/perfume-data';
import { ShoppingBag, Heart } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';

interface FragranceFinderProps {
  onAddToCart: (perfume: Perfume) => void;
  onViewDetails: (perfume: Perfume) => void;
}

export default function FragranceFinder({ onAddToCart, onViewDetails }: FragranceFinderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => selectedPerfume ? s.items.includes(selectedPerfume.id) : false);

  const handleSelect = useCallback((questionId: string, value: string) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentStep < quizQuestions.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setIsComplete(true);
      }
      setIsAnimating(false);
    }, 400);
  }, [answers, currentStep, isAnimating]);

  const recommendedIds = getRecommendations(answers);
  const recommendedPerfumes = perfumes.filter((p) => recommendedIds.includes(p.id));

  const progress = ((currentStep + (isComplete ? 1 : 0)) / quizQuestions.length) * 100;

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsComplete(false);
    setSelectedPerfume(null);
  };

  return (
    <section id="finder" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/[0.015] rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] tracking-luxury text-gold/60 mb-4 font-medium">
            Discover Your Scent
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pearl font-light mb-6">
            Fragrance
            <br />
            <span className="text-gold-gradient italic">Finder</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-6"
          />
          <p className="text-sm text-platinum/40 max-w-md mx-auto font-light leading-relaxed">
            Let us guide you to your perfect fragrance. Answer five questions
            and our AI will reveal the scents that match your soul.
          </p>
        </motion.div>

        {/* Quiz Container */}
        <div className="glass-strong rounded-sm p-8 sm:p-12 relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-charcoal">
            <motion.div
              className="h-full bg-gradient-to-r from-gold/80 to-gold"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>

          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={`step-${currentStep}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                {/* Step indicator */}
                <p className="text-[10px] tracking-luxury text-gold/40 mb-8 font-medium">
                  {String(currentStep + 1).padStart(2, '0')} / {String(quizQuestions.length).padStart(2, '0')}
                </p>

                {/* Question */}
                <h3 className="font-serif text-2xl sm:text-3xl text-pearl font-light mb-10 text-center leading-relaxed">
                  {quizQuestions[currentStep].question}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-2 gap-4">
                  {quizQuestions[currentStep].options.map((option) => {
                    const isSelected = answers[quizQuestions[currentStep].id] === option.value;
                    return (
                      <motion.button
                        key={option.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelect(quizQuestions[currentStep].id, option.value)}
                        className={`relative p-6 border text-center transition-all duration-400 ${
                          isSelected
                            ? 'border-gold/50 bg-gold/10 gold-glow'
                            : 'border-gold/10 bg-charcoal/30 hover:border-gold/30 hover:bg-charcoal/50'
                        }`}
                      >
                        <span className="text-2xl mb-3 block">{option.icon}</span>
                        <span className={`text-[11px] tracking-wide font-medium transition-colors duration-300 ${
                          isSelected ? 'text-gold' : 'text-platinum/70'
                        }`}>
                          {option.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-center mb-10">
                  <p className="text-[10px] tracking-luxury text-gold/40 mb-4 font-medium">
                    Your Perfect Match
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-pearl font-light">
                    We Recommend
                  </h3>
                </div>

                {selectedPerfume ? (
                  /* Selected Perfume Detail */
                  <motion.div
                    key={selectedPerfume.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                  >
                    <div className="w-48 h-48 mx-auto mb-6 relative">
                      <img
                        src={selectedPerfume.image}
                        alt={selectedPerfume.name}
                        className="w-full h-full object-contain drop-shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gold/5 rounded-full blur-[40px]" />
                    </div>
                    <h4 className="font-serif text-3xl text-pearl font-light mb-1">
                      {selectedPerfume.name}
                    </h4>
                    <p className="text-[11px] text-platinum/40 italic mb-1">
                      {selectedPerfume.subtitle}
                    </p>
                    <p className="text-[10px] tracking-luxury text-gold/60 mb-4">
                      {selectedPerfume.family}
                    </p>
                    <p className="text-sm text-platinum/40 font-light max-w-md mx-auto mb-6 leading-relaxed">
                      {selectedPerfume.description}
                    </p>
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <button
                        onClick={() => {
                          addItem({
                            id: selectedPerfume.id,
                            name: selectedPerfume.name,
                            image: selectedPerfume.image,
                            price: selectedPerfume.price,
                            size: 50,
                          });
                        }}
                        className="btn-gold px-6 py-2.5 text-[10px] flex items-center gap-2"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        Add to Cart — ${selectedPerfume.price}
                      </button>
                      <button
                        onClick={() => toggleWishlist(selectedPerfume.id)}
                        className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${
                          isInWishlist
                            ? 'border-gold/50 text-gold bg-gold/10'
                            : 'border-gold/20 text-platinum/60 hover:text-gold'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-gold' : ''}`} />
                      </button>
                    </div>
                    <button
                      onClick={() => setSelectedPerfume(null)}
                      className="text-[10px] tracking-wide text-platinum/30 hover:text-gold transition-colors"
                    >
                      ← Back to all recommendations
                    </button>
                  </motion.div>
                ) : (
                  /* Recommendation List */
                  <div className="space-y-4">
                    {recommendedPerfumes.map((perfume) => (
                      <motion.button
                        key={perfume.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedPerfume(perfume)}
                        className="w-full flex items-center gap-6 p-4 border border-gold/10 hover:border-gold/30 bg-charcoal/30 hover:bg-charcoal/50 transition-all duration-400 text-left"
                      >
                        <div className="w-16 h-16 flex-shrink-0 relative">
                          <img
                            src={perfume.image}
                            alt={perfume.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-xl text-pearl font-light">
                            {perfume.name}
                          </h4>
                          <p className="text-[10px] text-platinum/40 italic">
                            {perfume.subtitle}
                          </p>
                          <p className="text-[10px] tracking-wide text-gold/60 mt-1">
                            {perfume.family} · ${perfume.price}
                          </p>
                        </div>
                        <div className="text-gold/30 text-sm">→</div>
                      </motion.button>
                    ))}

                    <button
                      onClick={handleRestart}
                      className="w-full mt-6 btn-gold-outline py-3 text-[10px]"
                    >
                      Retake Quiz
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}