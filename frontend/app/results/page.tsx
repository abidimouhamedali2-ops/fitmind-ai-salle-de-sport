'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Award, Users, Target } from 'lucide-react';
import Link from 'next/link';

export default function ResultsPage() {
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
            <TrendingUp className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Résultats</span>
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
                Résultats
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Découvrez les transformations et succès de nos utilisateurs grâce à FitMind AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                value: '10,000+',
                label: 'Utilisateurs Actifs',
                icon: <Users className="w-6 h-6" />,
                gradient: 'from-orange-500 to-red-500',
              },
              {
                value: '85%',
                label: 'Objectifs Atteints',
                icon: <Target className="w-6 h-6" />,
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                value: '4.9/5',
                label: 'Satisfaction',
                icon: <Award className="w-6 h-6" />,
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                value: '92%',
                label: 'Réussite Long Terme',
                icon: <TrendingUp className="w-6 h-6" />,
                gradient: 'from-blue-500 to-cyan-500',
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mx-auto mb-4`}
                >
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Success Stories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: 'Marie L.',
                result: '-12kg en 3 mois',
                testimonial: 'FitMind AI a complètement transformé ma relation au sport et à la nutrition.',
                gradient: 'from-orange-500 to-pink-500',
              },
              {
                name: 'Thomas B.',
                result: '+5kg de muscle',
                testimonial: 'Les programmes personnalisés et le suivi constant m\'ont permis de dépasser mes limites.',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                name: 'Sophie M.',
                result: 'Marathon terminé',
                testimonial: 'Grâce au coaching IA, j\'ai pu préparer et réussir mon premier marathon.',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                name: 'David R.',
                result: 'Énergie +40%',
                testimonial: 'Ma forme physique et mon énergie quotidienne ont radicalement amélioré.',
                gradient: 'from-purple-500 to-pink-500',
              },
            ].map((story, index) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${story.gradient} flex items-center justify-center text-white font-bold flex-shrink-0`}
                  >
                    {story.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-white">{story.name}</h3>
                      <span className="text-sm text-orange-400 font-medium">{story.result}</span>
                    </div>
                    <p className="text-gray-300 text-sm italic">"{story.testimonial}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à écrire votre histoire ?
          </h2>
          <p className="text-gray-300 mb-6">
            Rejoignez les milliers d'utilisateurs qui ont déjà transformé leur vie avec FitMind AI.
          </p>
          <Link
            href="/start-free"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
          >
            Commencer ma transformation
          </Link>
        </div>
      </section>
    </div>
  );
}
