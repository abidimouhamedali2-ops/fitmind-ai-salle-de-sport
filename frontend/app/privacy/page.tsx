'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Lock, Eye, Database } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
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
            <Shield className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Confidentialité</span>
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
              Politique de
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Confidentialité
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Votre confiance est notre priorité. Découvrez comment nous protégeons et utilisons vos données.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Notre Engagement</h2>
              <p className="text-gray-300 leading-relaxed">
                Chez FitMind AI, nous nous engageons à protéger votre vie privée et à assurer la sécurité de vos données personnelles. 
                Cette politique explique comment nous collectons, utilisons et protégeons vos informations lorsque vous utilisez nos services.
              </p>
            </motion.div>

            {/* Data Collection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white">
                  <Database className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Données Collectées</h2>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: 'Informations de compte',
                    description: 'Email, nom, mot de passe crypté, et préférences utilisateur.',
                  },
                  {
                    title: 'Données de fitness',
                    description: 'Programmes d\'entraînement, progrès, objectifs et performances.',
                  },
                  {
                    title: 'Données d\'utilisation',
                    description: 'Comment vous interagissez avec notre application et fonctionnalités utilisées.',
                  },
                  {
                    title: 'Données techniques',
                    description: 'Adresse IP, type d\'appareil, navigateur et informations de connexion.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-orange-500/30 pl-4">
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Data Usage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white">
                  <Eye className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Utilisation des Données</h2>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: 'Personnalisation',
                    description: 'Adapter les programmes d\'entraînement et les recommandations à vos besoins.',
                  },
                  {
                    title: 'Amélioration du service',
                    description: 'Analyser les tendances d\'utilisation pour améliorer nos fonctionnalités.',
                  },
                  {
                    title: 'Support client',
                    description: 'Répondre à vos questions et résoudre les problèmes techniques.',
                  },
                  {
                    title: 'Sécurité',
                    description: 'Détecter et prévenir les activités frauduleuses ou abusives.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-blue-500/30 pl-4">
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Data Protection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                  <Lock className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-white">Protection des Données</h2>
              </div>
              <ul className="space-y-3">
                {[
                  'Cryptage AES-256 pour toutes les données sensibles',
                  'Serveurs sécurisés avec surveillance 24/7',
                  'Accès limité au personnel autorisé uniquement',
                  'Sauvegardes régulières et sécurisées',
                  'Conformité RGPD et régulations locales',
                  'Audits de sécurité réguliers',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Your Rights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Vos Droits</h2>
              <div className="space-y-4">
                {[
                  {
                    title: 'Accès',
                    description: 'Vous pouvez demander une copie de toutes vos données personnelles.',
                  },
                  {
                    title: 'Modification',
                    description: 'Mettez à jour vos informations personnelles à tout moment.',
                  },
                  {
                    title: 'Suppression',
                    description: 'Demandez la suppression de vos données conformément au RGPD.',
                  },
                  {
                    title: 'Portabilité',
                    description: 'Exportez vos données dans un format lisible par machine.',
                  },
                  {
                    title: 'Opposition',
                    description: 'Opposez-vous à certains traitements de vos données.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-gray-300 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Questions sur la Confidentialité ?</h2>
              <p className="text-gray-300 mb-6">
                Pour toute question concernant cette politique de confidentialité ou l'utilisation de vos données, 
                contactez notre délégué à la protection des données.
              </p>
              <div className="space-y-2">
                <p className="text-white">
                  <span className="text-gray-400">Email :</span> privacy@fitmind.ai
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
