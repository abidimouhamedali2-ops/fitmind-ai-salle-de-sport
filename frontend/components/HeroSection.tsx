'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Dumbbell, Heart } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        {/* Central Orb Container */}
        <div className="relative flex items-center justify-center mb-16">
          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ width: '800px', height: '600px' }}>
            {/* Top Left Connection */}
            <motion.line
              x1="400"
              y1="300"
              x2="200"
              y2="150"
              stroke="#FB923C"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            {/* Top Right Connection */}
            <motion.line
              x1="400"
              y1="300"
              x2="600"
              y2="150"
              stroke="#FB923C"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.7 }}
            />
            {/* Bottom Left Connection */}
            <motion.line
              x1="400"
              y1="300"
              x2="200"
              y2="450"
              stroke="#FB923C"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.9 }}
            />
            {/* Bottom Right Connection */}
            <motion.line
              x1="400"
              y1="300"
              x2="600"
              y2="450"
              stroke="#FB923C"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1.1 }}
            />
          </svg>

          {/* Central Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="w-48 h-48 md:w-64 md:h-64 relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full blur-2xl opacity-60 animate-pulse" />
              
              {/* Main Orb */}
              <div className="relative w-full h-full bg-gradient-to-br from-orange-300 via-orange-400 to-orange-500 rounded-full shadow-2xl flex items-center justify-center backdrop-blur-xl border border-orange-200/50">
                <div className="text-center text-white">
                  <div className="text-2xl md:text-3xl font-bold mb-1">HUMAN</div>
                  <div className="w-12 h-0.5 bg-white/60 mx-auto mb-1" />
                  <div className="text-xl md:text-2xl font-bold">AI</div>
                </div>
              </div>

              {/* Floating Icons */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-8 -left-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <Brain className="w-6 h-6 text-orange-500" />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-8 -right-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <Dumbbell className="w-6 h-6 text-orange-500" />
              </motion.div>

              <motion.div
                animate={{ 
                  x: [0, 10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
                className="absolute -top-8 -right-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-orange-500" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="relative">
          {/* Top Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="absolute top-0 left-0 md:left-1/4 transform -translate-x-1/2 md:translate-x-0"
          >
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-orange-100/50 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">Programmes personnalisés</h3>
              </div>
              <p className="text-gray-600 text-sm">Adaptés à vos objectifs et votre niveau de fitness</p>
            </div>
          </motion.div>

          {/* Top Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="absolute top-0 right-0 md:right-1/4 transform translate-x-1/2 md:translate-x-0"
          >
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-orange-100/50 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">IA avancée</h3>
              </div>
              <p className="text-gray-600 text-sm">Coach IA disponible 24/7 pour vous guider</p>
            </div>
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="absolute bottom-0 left-0 md:left-1/4 transform -translate-x-1/2 md:translate-x-0"
          >
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-orange-100/50 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">Suivi performance</h3>
              </div>
              <p className="text-gray-600 text-sm">Analytics détaillés pour suivre vos progrès</p>
            </div>
          </motion.div>

          {/* Bottom Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="absolute bottom-0 right-0 md:right-1/4 transform translate-x-1/2 md:translate-x-0"
          >
            <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-orange-100/50 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">Coaching certifié</h3>
              </div>
              <p className="text-gray-600 text-sm">500+ coachs certifiés pour vous accompagner</p>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="relative z-20 text-center mt-32"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            FitMind AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
            La plateforme de coaching fitness qui allie expertise humaine et intelligence artificielle pour transformer votre parcours
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register-unified"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-orange-400/25"
            >
              Commencer gratuitement
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-xl border border-gray-200 text-gray-700 font-semibold rounded-xl"
            >
              Voir la démo
            </Link>
          </div>

          <div className="flex items-center justify-center gap-8 mt-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>Aucune carte requise</span>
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
        </motion.div>
      </div>
    </section>
  );
}
