'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, FileText, AlertCircle, CheckCircle, Scale } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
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
            <FileText className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Conditions Générales</span>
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
              Conditions
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Générales
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Les termes et conditions qui régissent votre utilisation de la plateforme FitMind AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Acceptation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Acceptation des Conditions</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">
                En créant un compte et en utilisant FitMind AI, vous acceptez ces conditions générales d'utilisation. 
                Si vous n'acceptez pas ces termes, veuillez ne pas utiliser notre service.
              </p>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Description des Services</h2>
              <p className="text-gray-300 mb-4">
                FitMind AI fournit une plateforme de coaching fitness basée sur l'intelligence artificielle, incluant :
              </p>
              <ul className="space-y-2">
                {[
                  'Programmes d\'entraînement personnalisés',
                  'Coaching par IA 24/7',
                  'Suivi des progrès et analytics',
                  'Conseils nutritionnels',
                  'Communauté et support',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Responsabilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                  <Scale className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Responsabilités</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-white mb-3">Vos Responsabilités</h3>
                  <ul className="space-y-2">
                    {[
                      'Fournir des informations exactes',
                      'Maintenir la sécurité de votre compte',
                      'Utiliser le service à des fins légales',
                      'Respecter les autres utilisateurs',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-3">Nos Responsabilités</h3>
                  <ul className="space-y-2">
                    {[
                      'Fournir un service de qualité',
                      'Protéger vos données personnelles',
                      'Maintenir la plateforme disponible',
                      'Améliorer continuellement le service',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Limitations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Limitations et Exclusions</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-white mb-2">Limitation de Responsabilité</h3>
                  <p className="text-gray-300 text-sm">
                    FitMind AI n'est pas responsable des blessures ou problèmes de santé résultant de l'utilisation 
                    de nos programmes. Consultez toujours un professionnel de santé avant de commencer un nouveau programme d'exercice.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Disponibilité du Service</h3>
                  <p className="text-gray-300 text-sm">
                    Nous nous efforçons de maintenir le service disponible 24/7, mais des interruptions peuvent survenir 
                    pour la maintenance, les mises à jour ou des raisons techniques indépendantes de notre volonté.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Privacy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Confidentialité</h2>
              <p className="text-gray-300 mb-4">
                Votre vie privée est importante pour nous. L'utilisation de vos données personnelles est régie 
                par notre politique de confidentialité, qui fait partie intégrante de ces conditions.
              </p>
              <Link
                href="/privacy"
                className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium"
              >
                Voir notre politique de confidentialité →
              </Link>
            </motion.div>

            {/* Termination */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Résiliation</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-white mb-2">Résiliation par l'Utilisateur</h3>
                  <p className="text-gray-300 text-sm">
                    Vous pouvez résilier votre compte à tout moment depuis les paramètres de votre compte. 
                    La résiliation prend effet immédiatement.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Résiliation par FitMind AI</h3>
                  <p className="text-gray-300 text-sm">
                    Nous nous réservons le droit de résilier votre compte en cas de violation de ces conditions 
                    ou d'utilisation abusive du service.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Modifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Modifications des Conditions</h2>
              <p className="text-gray-300">
                Nous pouvons modifier ces conditions périodiquement. Les modifications seront notifiées 
                par email ou via la plateforme. Votre utilisation continue du service après les modifications 
                constitue une acceptation des nouveaux termes.
              </p>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
              <p className="text-gray-300 mb-6">
                Pour toute question concernant ces conditions générales, contactez notre équipe juridique.
              </p>
              <div className="space-y-2">
                <p className="text-white">
                  <span className="text-gray-400">Email :</span> legal@fitmind.ai
                </p>
                <p className="text-white">
                  <span className="text-gray-400">Dernière mise à jour :</span> 25 Novembre 2024
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
