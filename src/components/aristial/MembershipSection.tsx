'use client';

import { motion } from 'framer-motion';
import { Crown, Gift, Truck, Star, Zap, Sparkles } from 'lucide-react';

const benefits = [
  { icon: Zap, title: 'Early Access', description: 'Be the first to experience new releases 48 hours before the world.' },
  { icon: Gift, title: 'Birthday Gift', description: 'A complimentary 10ml travel size of your choice on your birthday.' },
  { icon: Truck, title: 'Priority Shipping', description: 'Complimentary express delivery on every order, worldwide.' },
  { icon: Star, title: 'VIP Events', description: 'Invitations to private launches, masterclasses, and tastings.' },
  { icon: Sparkles, title: 'Private Collection', description: 'Access to exclusive fragrances available only to Privé members.' },
  { icon: Crown, title: '15% Discount', description: 'Permanent discount across the entire ARISTIAL collection.' },
];

export default function MembershipSection() {
  return (
    <section id="membership" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gold/[0.02] rounded-full blur-[200px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-charcoal/30 to-obsidian" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="text-[11px] tracking-luxury text-gold/60 mb-4 font-medium">
            Exclusive Membership
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-pearl font-light mb-6">
            ARISTIAL
            <br />
            <span className="text-gold-gradient italic">Privé</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '120px' }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mb-6"
          />
          <p className="text-sm text-platinum/40 max-w-lg mx-auto font-light leading-relaxed">
            An invitation to the most exclusive fragrance club in the world.
            Privé membership is reserved for those who understand that
            true luxury is not purchased — it is earned.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Membership Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[1.6/1] max-w-md mx-auto">
              {/* Card */}
              <div className="absolute inset-0 rounded-sm overflow-hidden gold-glow-strong">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/membership-card.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-obsidian/70 via-obsidian/50 to-charcoal/70" />

                {/* Card Content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-auto">
                      <h3 className="font-serif text-2xl text-gold-gradient tracking-[0.2em]">
                        ARISTIAL
                      </h3>
                      <Crown className="w-5 h-5 text-gold/60" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] tracking-luxury text-gold/40 mb-1">
                      MEMBERSHIP CARD
                    </p>
                    <p className="font-serif text-xl text-pearl font-light tracking-wide">
                      PRIVÉ
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-[8px] tracking-luxury text-platinum/20">MEMBER SINCE</p>
                        <p className="text-[11px] text-platinum/60 font-light">2025</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] tracking-luxury text-platinum/20">TIER</p>
                        <p className="text-[11px] text-gold font-medium tracking-wide">GOLD</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reflection */}
              <div className="absolute -bottom-4 left-4 right-4 h-16 bg-gold/[0.03] blur-xl rounded-full" />
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="group p-5 border border-gold/5 hover:border-gold/20 transition-all duration-500 bg-charcoal/20 hover:bg-charcoal/40"
                >
                  <benefit.icon className="w-4 h-4 text-gold/50 mb-3 group-hover:text-gold transition-colors" />
                  <h4 className="text-[12px] tracking-wide text-pearl font-medium mb-1">
                    {benefit.title}
                  </h4>
                  <p className="text-[11px] text-platinum/30 font-light leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-8 text-center sm:text-left"
            >
              <button className="btn-gold px-8 py-3.5 text-[11px]">
                Request Membership
              </button>
              <p className="text-[10px] text-platinum/20 mt-3 font-light">
                Membership is by invitation or application. Annual fee: $350
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-32" />
    </section>
  );
}