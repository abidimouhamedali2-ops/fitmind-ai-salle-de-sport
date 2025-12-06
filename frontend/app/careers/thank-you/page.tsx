'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Briefcase, Clock, Mail } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function CareerThankYouPage() {
  useEffect(() => {
    // Log pour tracking
    console.log('Career application submitted successfully');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux offres
          </Link>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Candidature Reçue</span>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-12 px-6 min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>

            {/* Success Message */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Candidature envoyée avec succès !
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Merci pour votre intérêt pour rejoindre FitMind AI. Nous avons bien reçu votre candidature et nous l'étudierons avec attention.
            </p>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 mb-8"
            >
              <h2 className="text-xl font-bold text-white mb-6">Prochaines étapes</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: <Mail className="w-5 h-5" />,
                    title: 'Confirmation email',
                    description: 'Vous recevrez un email de confirmation dans les prochaines minutes',
                    time: 'Immédiat',
                    gradient: 'from-orange-500 to-red-500',
                  },
                  {
                    icon: <Briefcase className="w-5 h-5" />,
                    title: 'Examen de votre candidature',
                    description: 'Notre équipe étudie votre profil et votre expérience',
                    time: '2-3 jours',
                    gradient: 'from-blue-500 to-cyan-500',
                  },
                  {
                    icon: <Clock className="w-5 h-5" />,
                    title: 'Entretien',
                    description: 'Si votre profil correspond, nous vous contacterons pour un entretien',
                    time: '1 semaine',
                    gradient: 'from-green-500 to-emerald-500',
                  },
                ].map((step, index) => (
                  <div key={step.title} className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white flex-shrink-0`}
                    >
                      {step.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-white mb-1">{step.title}</h3>
                      <p className="text-gray-300 text-sm mb-1">{step.description}</p>
                      <p className="text-gray-400 text-xs">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-2xl p-6 mb-8"
            >
              <h3 className="text-lg font-semibold text-white mb-3">Questions ?</h3>
              <p className="text-gray-300 mb-4">
                N'hésitez pas à nous contacter si vous avez des questions sur votre candidature.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="mailto:careers@fitmind.ai"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-white font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  careers@fitmind.ai
                </Link>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
                >
                  Voir d'autres offres
                </Link>
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-sm"
            >
              <p>Référence de votre candidature : FIT-{Date.now()}</p>
              <p className="mt-2">Date de soumission : {new Date().toLocaleDateString('fr-FR')}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
