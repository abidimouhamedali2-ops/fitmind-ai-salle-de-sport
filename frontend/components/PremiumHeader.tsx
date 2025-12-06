'use client';

import { motion } from 'framer-motion';
import { Menu, X, Globe, ArrowRight, Play } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export function PremiumHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold text-white">FitMind</span>
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-1">AI</span>
            </div>
          </motion.div>

          {/* Navigation Desktop */}
          <nav className="hidden xl:flex items-center gap-8">
            {[
              { name: 'Plateforme', href: '/platform' },
              { name: 'Fonctionnalités', href: '/features' },
              { name: 'Coachs IA', href: '/coaches' },
              { name: 'Résultats', href: '/results' },
              { name: 'Prix', href: '/pricing' }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white/80 hover:text-white font-medium transition-all duration-300 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-pink-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector */}
            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/20"
              >
                <Play className="w-4 h-4" />
                Démo
              </Link>
              
              <Link
                href="/register-unified"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-full shadow-lg shadow-orange-500/25 transition-all duration-300 hover:shadow-orange-500/40"
              >
                Commencer
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden mt-4 pt-4 border-t border-white/20"
          >
            <nav className="flex flex-col gap-4">
              {[
                { name: 'Plateforme', href: '/platform' },
                { name: 'Fonctionnalités', href: '/features' },
                { name: 'Coachs IA', href: '/coaches' },
                { name: 'Résultats', href: '/results' },
                { name: 'Prix', href: '/pricing' }
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/80 hover:text-white font-medium transition-all duration-300"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <Link href="/register-unified" className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold rounded-full">
                  Commencer
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
