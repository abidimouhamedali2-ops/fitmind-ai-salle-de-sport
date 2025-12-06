'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

export function PremiumCTA() {
  return (
    <section className="relative py-24 px-6">
      {/* Background with gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        
        {/* Animated gradient overlay */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-red-600/20 to-pink-600/20"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Main CTA Card */}
          <div className="relative p-12 md:p-20 rounded-4xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-50">
              <div className="w-full h-full" style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 2px, transparent 2px)`,
                backgroundSize: '60px 60px'
              }} />
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-purple-500/10" />
            
            <div className="relative z-10 text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 backdrop-blur-xl mb-8"
              >
                <Sparkles className="w-5 h-5 text-orange-400" />
                <span className="text-orange-300 font-medium">Offre Spéciale Limitée</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              </motion.div>
              
              {/* Main Title */}
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Prêt à Transformer
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                  Votre Fitness ?
                </span>
              </h2>
              
              {/* Description */}
              <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Rejoignez des milliers d'athlètes qui atteignent leurs objectifs avec notre technologie de coaching IA révolutionnaire
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/register-unified"
                    className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-xl rounded-full shadow-2xl shadow-orange-500/30 transition-all duration-300 hover:shadow-orange-500/50"
                  >
                    Commencer Gratuitement
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/demo"
                    className="group inline-flex items-center gap-3 px-10 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold text-xl rounded-full transition-all duration-300 hover:bg-white/20"
                  >
                    Voir la Démo
                    <Zap className="w-6 h-6" />
                  </Link>
                </motion.div>
              </div>
              
              {/* Trust indicators */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>Aucune carte bancaire</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span>Essai de 14 jours</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  <span>Annulation à tout moment</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating cards */}
          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-3xl backdrop-blur-xl border border-orange-500/30 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">14</div>
              <div className="text-sm text-orange-300">jours gratuits</div>
            </div>
          </motion.div>
          
          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl backdrop-blur-xl border border-purple-500/30 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">10k+</div>
              <div className="text-sm text-purple-300">utilisateurs</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
