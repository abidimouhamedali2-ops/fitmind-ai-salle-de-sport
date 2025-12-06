'use client';

import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200/50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">FitMind AI</span>
            </motion.div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { name: 'Plateforme', href: '/platform' },
              { name: 'Solutions', href: '/features' },
              { name: 'Coachs', href: '/coaches' },
              { name: 'Cas d\'étude', href: '/results' }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">FR</span>
            </motion.button>

            {/* Login Button */}
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors"
              >
                Connexion
              </motion.button>
            </Link>

            {/* CTA Button */}
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium rounded-lg shadow-lg shadow-orange-400/25"
              >
                Parler à un expert
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2"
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
            className="lg:hidden mt-4 pt-4 border-t border-gray-200"
          >
            <nav className="flex flex-col gap-4">
              {[
                { name: 'Plateforme', href: '/platform' },
                { name: 'Solutions', href: '/features' },
                { name: 'Coachs', href: '/coaches' },
                { name: 'Cas d\'étude', href: '/results' }
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <Link href="/login">
                  <button className="w-full px-6 py-2 text-gray-700 font-medium hover:text-gray-900 transition-colors text-left">
                    Connexion
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="w-full px-6 py-2 bg-gradient-to-r from-orange-400 to-orange-600 text-white font-medium rounded-lg">
                    Parler à un expert
                  </button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
