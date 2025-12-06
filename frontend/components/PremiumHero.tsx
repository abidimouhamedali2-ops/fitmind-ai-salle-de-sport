'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Brain, Heart, Zap, Target } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export function PremiumHero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient and effects */}
      <div className="absolute inset-0">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        
        {/* Animated gradient orbs */}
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
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-orange-600/20 via-red-600/20 to-pink-600/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-3xl"
        />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 2px, transparent 2px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 backdrop-blur-xl"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-orange-400" />
                <span className="text-orange-300 font-medium">Nouveau : Coach IA 3.0</span>
              </div>
              <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 font-medium">Actif</span>
            </motion.div>

            {/* Main title */}
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                <span className="text-white">Transformez</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
                  Votre Fitness
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl"
              >
                L'alliance parfaite entre expertise humaine et intelligence artificielle pour des résultats exceptionnels. 
                <span className="text-orange-400 font-semibold"> 10x plus rapide</span> que les méthodes traditionnelles.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="/register-unified"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-lg rounded-full shadow-2xl shadow-orange-500/30 transition-all duration-300 hover:shadow-orange-500/50"
              >
                Commencer gratuitement
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link
                href="/demo"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold text-lg rounded-full transition-all duration-300 hover:bg-white/20"
              >
                <Play className="w-5 h-5" />
                Voir la démo
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-6 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span>Aucune carte bancaire</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span>Essai de 14 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span>10,000+ utilisateurs</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Visual content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[600px] lg:h-[700px]"
          >
            {/* Central 3D-like element */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Glowing orb */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="relative w-64 h-64 md:w-80 md:h-80"
              >
                {/* Outer glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/40 via-red-500/40 to-pink-500/40 rounded-full blur-3xl" />
                
                {/* Main orb */}
                <div className="relative w-full h-full bg-gradient-to-br from-orange-600 via-red-600 to-pink-600 rounded-full shadow-2xl flex items-center justify-center backdrop-blur-xl border border-white/20">
                  <div className="text-center text-white p-8">
                    <div className="text-3xl md:text-4xl font-bold mb-2">HUMAN</div>
                    <div className="w-16 h-0.5 bg-white/60 mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-bold">AI</div>
                  </div>
                </div>

                {/* Floating icons */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -top-12 -left-12 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl flex items-center justify-center border border-white/20"
                >
                  <Brain className="w-8 h-8 text-orange-400" />
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, 20, 0],
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute -bottom-12 -right-12 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl flex items-center justify-center border border-white/20"
                >
                  <Heart className="w-8 h-8 text-pink-400" />
                </motion.div>

                <motion.div
                  animate={{
                    x: [0, 20, 0],
                    rotate: [0, 15, -15, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute -top-12 -right-12 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl flex items-center justify-center border border-white/20"
                >
                  <Zap className="w-8 h-8 text-yellow-400" />
                </motion.div>

                <motion.div
                  animate={{
                    x: [0, -20, 0],
                    rotate: [0, -15, 15, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 3
                  }}
                  className="absolute -bottom-12 -left-12 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl flex items-center justify-center border border-white/20"
                >
                  <Target className="w-8 h-8 text-green-400" />
                </motion.div>
              </motion.div>
            </div>

            {/* Feature cards floating around */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-20 left-10 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 max-w-xs"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-semibold">IA Avancée</h3>
              </div>
              <p className="text-gray-300 text-sm">Coach personnel 24/7</p>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-20 right-10 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 max-w-xs"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-white font-semibold">Résultats</h3>
              </div>
              <p className="text-gray-300 text-sm">3x plus rapides</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
