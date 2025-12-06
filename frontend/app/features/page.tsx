'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Target, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

export default function FeaturesPage() {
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
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Fonctionnalités</span>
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
              Toutes nos
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Fonctionnalités
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Découvrez les outils et fonctionnalités qui font de FitMind AI la meilleure solution de coaching fitness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Target className="w-6 h-6" />,
                title: 'Coach IA Personnel',
                description: 'Votre coach intelligent disponible 24/7 pour vous guider',
                gradient: 'from-orange-500 to-red-500',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Programmes Sur Mesure',
                description: 'Plans d\'entraînement adaptés à vos objectifs et votre niveau',
                gradient: 'from-yellow-500 to-orange-500',
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Suivi Avancé',
                description: 'Analytics détaillés pour suivre vos progrès en temps réel',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: 'Nutrition IA',
                description: 'Conseils nutritionnels personnalisés par intelligence artificielle',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: 'Objectifs Intelligents',
                description: 'Définition d\'objectifs réalistes et atteignables',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Community',
                description: 'Rejoignez une communauté de passionnés de fitness',
                gradient: 'from-indigo-500 to-purple-500',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Essayez toutes nos fonctionnalités
          </h2>
          <p className="text-gray-300 mb-6">
            Commencez votre essai gratuit de 14 jours et découvrez tout ce que FitMind AI peut faire pour vous.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
          >
            Voir la démo
          </Link>
        </div>
      </section>
    </div>
  );
}
