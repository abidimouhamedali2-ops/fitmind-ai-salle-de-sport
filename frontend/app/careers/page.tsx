'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, MapPin, Clock, DollarSign, Users } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function CareersPage() {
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
            <Briefcase className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Carrières</span>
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
              Rejoignez
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Notre Équipe
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Nous recherchons des talents passionnés pour nous aider à révolutionner le fitness avec l'intelligence artificielle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Postes Ouverts</h2>
          <div className="space-y-6">
            {[
              {
                id: 'frontend-dev',
                title: 'Senior Frontend Developer',
                department: 'Engineering',
                location: 'Paris / Remote',
                type: 'Full-time',
                salary: '60k-80k€',
                description: 'Nous recherchons un développeur frontend expérimenté pour rejoindre notre équipe produit.',
                requirements: [
                  '5+ ans d\'expérience React/Next.js',
                  'TypeScript avancé',
                  'Passion pour le fitness',
                  'Esprit d\'équipe',
                ],
                gradient: 'from-orange-500 to-red-500',
              },
              {
                id: 'ml-engineer',
                title: 'Machine Learning Engineer',
                department: 'AI Research',
                location: 'Remote',
                type: 'Full-time',
                salary: '70k-90k€',
                description: 'Rejoignez notre équipe d\'IA pour développer les algorithmes de coaching intelligent.',
                requirements: [
                  'Expérience Python/ML',
                  'Deep learning knowledge',
                  'Computer vision (plus)',
                  'Publication académique (plus)',
                ],
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                id: 'fitness-coach',
                title: 'Fitness Coach',
                department: 'Coaching',
                location: 'Paris',
                type: 'Full-time',
                salary: '40k-55k€',
                description: 'Devenez coach certifié FitMind et aidez nos clients à atteindre leurs objectifs.',
                requirements: [
                  'Certification coaching',
                  'Expérience 3+ ans',
                  'Connaissances nutrition',
                  'Approche empathique',
                ],
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                id: 'product-designer',
                title: 'Product Designer',
                department: 'Design',
                location: 'Paris / Remote',
                type: 'Full-time',
                salary: '50k-70k€',
                description: 'Créez des expériences exceptionnelles pour notre application fitness.',
                requirements: [
                  'Portfolio solide',
                  'Figma/Master',
                  'UX/UI expertise',
                  'Mobile first mindset',
                ],
                gradient: 'from-purple-500 to-pink-500',
              },
            ].map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{job.title}</h3>
                    <p className="text-gray-300 mb-3">{job.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-400">
                        <Briefcase className="w-4 h-4" />
                        {job.department}
                      </div>
                      <div className="flex items-center gap-1 text-gray-400">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1 text-gray-400">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1 text-gray-400">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/careers/apply?jobId=${job.id}`}
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${job.gradient} rounded-xl text-white font-semibold shadow-lg whitespace-nowrap`}
                  >
                    Postuler
                  </Link>
                </div>
                
                <div className="border-t border-white/10 pt-4">
                  <h4 className="font-semibold text-white mb-2">Compétences requises:</h4>
                  <ul className="space-y-1">
                    {job.requirements.map((req) => (
                      <li key={req} className="flex items-center gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Notre Culture</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Users className="w-6 h-6" />,
                title: 'Collaboration',
                description: 'Nous travaillons ensemble pour atteindre des objectifs communs',
                gradient: 'from-orange-500 to-red-500',
              },
              {
                icon: <Briefcase className="w-6 h-6" />,
                title: 'Innovation',
                description: 'Nous encourageons la créativité et l\'expérimentation',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Flexibilité',
                description: 'Remote-friendly et équilibre vie pro/perso',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                icon: <DollarSign className="w-6 h-6" />,
                title: 'Croissance',
                description: 'Opportunités de développement et d\'apprentissage',
                gradient: 'from-purple-500 to-pink-500',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center text-white mx-auto mb-4`}
                >
                  {value.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pas de poste correspondant ?
          </h2>
          <p className="text-gray-300 mb-6">
            Nous sommes toujours intéressés par les profils exceptionnels. Envoyez-nous votre CV spontané.
          </p>
          <Link
            href="/careers/apply"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
          >
            Envoyer mon CV
          </Link>
        </div>
      </section>
    </div>
  );
}
