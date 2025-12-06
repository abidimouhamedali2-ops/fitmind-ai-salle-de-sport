'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Check, Zap, Crown, Star } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Tarifs</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Nos
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Tarifs
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choisissez le plan qui vous convient et commencez votre transformation fitness dès aujourd'hui.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20"
            >
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                <div className="text-4xl font-bold text-white mb-2">
                  Gratuit
                </div>
                <p className="text-gray-400 text-sm">Pour débuter</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  '1 Coach IA',
                  'Programmes de base',
                  'Suivi simple',
                  'Community access',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/register-unified"
                className="block w-full py-3 px-6 bg-white/10 border border-white/20 rounded-xl text-white font-semibold text-center hover:bg-white/20 transition-colors"
              >
                Commencer gratuitement
              </Link>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/30 relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full text-white text-xs font-semibold">
                POPULAIRE
              </div>
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                <div className="text-4xl font-bold text-white mb-2">
                  19,99€
                  <span className="text-lg text-gray-400">/mois</span>
                </div>
                <p className="text-gray-400 text-sm">Pour les passionnés</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  '3 Coachs IA',
                  'Programmes avancés',
                  'Suivi détaillé',
                  'Nutrition IA',
                  'Priority support',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/start-free"
                className="block w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold text-center shadow-lg shadow-orange-500/25"
              >
                Essayer 14 jours
              </Link>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20"
            >
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Premium</h3>
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  39,99€
                  <span className="text-lg text-gray-400">/mois</span>
                </div>
                <p className="text-gray-400 text-sm">Pour les athlètes</p>
              </div>
              <ul className="space-y-3 mb-6">
                {[
                  'Coachs IA illimités',
                  'Programmes sur mesure',
                  'Suivi pro',
                  'Nutrition premium',
                  '1-on-1 coaching',
                  'API access',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/start-free"
                className="block w-full py-3 px-6 bg-white/10 border border-white/20 rounded-xl text-white font-semibold text-center hover:bg-white/20 transition-colors"
              >
                Contacter le sales
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Questions Fréquentes</h2>
          <div className="space-y-4">
            {[
              {
                q: 'Puis-je changer de plan à tout moment ?',
                a: 'Oui, vous pouvez upgrade ou downgrade votre plan à n\'importe quel moment.',
              },
              {
                q: 'Y a-t-il un engagement minimal ?',
                a: 'Non, tous nos plans sont sans engagement. Résiliez quand vous voulez.',
              },
              {
                q: 'Comment fonctionne l\'essai gratuit ?',
                a: '14 jours d\'accès complet à toutes les fonctionnalités Pro, sans carte bancaire.',
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/20"
              >
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-300 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
