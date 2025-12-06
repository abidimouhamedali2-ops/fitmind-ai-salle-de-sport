'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Users, Target, Award, Globe } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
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
            <Users className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">À Propos</span>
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
              Notre
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Histoire
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              FitMind AI nait de la passion pour le fitness et de la puissance de l'intelligence artificielle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Notre Mission</h2>
              <p className="text-gray-300 mb-4">
                Démocratiser l'accès au coaching fitness de qualité grâce à l'intelligence artificielle, 
                en rendant le coaching personnalisé accessible à tous, partout et à tout moment.
              </p>
              <div className="space-y-3">
                {[
                  'Rendre le coaching fitness accessible',
                  'Utiliser l\'IA pour personnaliser l\'expérience',
                  'Créer une communauté engagée',
                  'Garantir des résultats mesurables',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                    <Target className="w-4 h-4 text-orange-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Nos Valeurs</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: <Award className="w-6 h-6" />,
                    title: 'Excellence',
                    description: 'Nous visons l\'excellence dans chaque programme et interaction.',
                    gradient: 'from-orange-500 to-red-500',
                  },
                  {
                    icon: <Users className="w-6 h-6" />,
                    title: 'Humain',
                    description: 'La technologie au service de l\'humain, pas l\'inverse.',
                    gradient: 'from-blue-500 to-cyan-500',
                  },
                  {
                    icon: <Globe className="w-6 h-6" />,
                    title: 'Impact',
                    description: 'Nous mesurons notre succès par votre transformation.',
                    gradient: 'from-green-500 to-emerald-500',
                  },
                ].map((value) => (
                  <div key={value.title} className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${value.gradient} flex items-center justify-center text-white flex-shrink-0`}
                    >
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{value.title}</h3>
                      <p className="text-sm text-gray-300">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Alex Martin',
                role: 'CEO & Co-founder',
                description: 'Expert en fitness et entrepreneur passionné',
              },
              {
                name: 'Sarah Chen',
                role: 'CTO & Co-founder',
                description: 'Spécialiste en IA et machine learning',
              },
              {
                name: 'Mike Johnson',
                role: 'Head Coach',
                description: '20 ans d\'expérience en coaching sportif',
              },
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-orange-400 text-sm mb-2">{member.role}</p>
                <p className="text-gray-300 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Rejoignez notre aventure
          </h2>
          <p className="text-gray-300 mb-6">
            Nous sommes toujours à la recherche de talents passionnés pour nous aider à transformer le fitness.
          </p>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
          >
            Voir nos offres
          </Link>
        </div>
      </section>
    </div>
  );
}
