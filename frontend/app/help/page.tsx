'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, HelpCircle, Search, MessageCircle, Mail, Book, Zap } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const faqData = [
    {
      category: 'Commencer',
      icon: <Zap className="w-5 h-5" />,
      gradient: 'from-orange-500 to-red-500',
      questions: [
        {
          q: 'Comment créer mon compte FitMind AI ?',
          a: 'Cliquez sur "Commencer gratuitement" et remplissez le formulaire d\'inscription. Vous aurez accès à 14 jours d\'essai gratuit.',
        },
        {
          q: 'Qu\'est-ce que l\'essai gratuit ?',
          a: 'L\'essai gratuit vous donne accès à toutes les fonctionnalités Pro pendant 14 jours, sans engagement et sans carte bancaire.',
        },
        {
          q: 'Comment choisir mon coach IA ?',
          a: 'Après l\'inscription, vous répondrez à un questionnaire qui nous permettra de vous recommander le coach IA le plus adapté à vos objectifs.',
        },
      ],
    },
    {
      category: 'Abonnement',
      icon: <Book className="w-5 h-5" />,
      gradient: 'from-blue-500 to-cyan-500',
      questions: [
        {
          q: 'Quels sont les tarifs des abonnements ?',
          a: 'Nous proposons 3 plans : Gratuit, Pro (19,99€/mois) et Premium (39,99€/mois). Consultez notre page Tarifs pour plus de détails.',
        },
        {
          q: 'Puis-je changer de plan ?',
          a: 'Oui, vous pouvez upgrade ou downgrade votre plan à n\'importe quel moment depuis votre tableau de bord.',
        },
        {
          q: 'Comment annuler mon abonnement ?',
          a: 'Vous pouvez annuler à tout moment depuis les paramètres de votre compte. L\'annulation prend effet à la fin de la période de facturation.',
        },
      ],
    },
    {
      category: 'Utilisation',
      icon: <MessageCircle className="w-5 h-5" />,
      gradient: 'from-green-500 to-emerald-500',
      questions: [
        {
          q: 'Comment accéder à mes programmes ?',
          a: 'Connectez-vous à votre compte et cliquez sur "Mes Programmes" dans le menu pour voir tous vos plans d\'entraînement.',
        },
        {
          q: 'Puis-je utiliser FitMind AI hors ligne ?',
          a: 'Oui, vous pouvez télécharger vos programmes pour les utiliser hors connexion. La synchronisation se fera lors de votre prochaine connexion.',
        },
        {
          q: 'Comment suivre mes progrès ?',
          a: 'Votre tableau de bord affiche des statistiques détaillées sur vos performances, votre évolution et vos objectifs atteints.',
        },
      ],
    },
    {
      category: 'Technique',
      icon: <HelpCircle className="w-5 h-5" />,
      gradient: 'from-purple-500 to-pink-500',
      questions: [
        {
          q: 'Sur quelles plateformes fonctionne FitMind AI ?',
          a: 'FitMind AI est disponible sur iOS, Android, et web. Vos données sont synchronisées sur tous vos appareils.',
        },
        {
          q: 'Mes données sont-elles sécurisées ?',
          a: 'Oui, nous utilisons un cryptage de bout en bout et respectons RGPD. Vos données de santé ne sont jamais partagées.',
        },
        {
          q: 'Comment réinitialiser mon mot de passe ?',
          a: 'Cliquez sur "Mot de passe oublié" sur la page de connexion et suivez les instructions envoyées par email.',
        },
      ],
    },
  ];

  const filteredCategories = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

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
            <HelpCircle className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Centre d\'Aide</span>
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
              Centre d'
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                Aide
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Trouvez des réponses à vos questions et découvrez comment tirer le meilleur parti de FitMind AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une réponse..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-6">
            {filteredCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 overflow-hidden"
              >
                {/* Category Header */}
                <button
                  onClick={() => setExpandedCategory(
                    expandedCategory === category.category ? null : category.category
                  )}
                  className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center text-white`}
                    >
                      {category.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.category}</h3>
                    <span className="text-sm text-gray-400">({category.questions.length} questions)</span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 ${
                      expandedCategory === category.category ? 'rotate-180' : ''
                    }`}
                  >
                    <span className="text-white text-sm">▼</span>
                  </div>
                </button>

                {/* Questions */}
                {expandedCategory === category.category && (
                  <div className="border-t border-white/10">
                    {category.questions.map((item, questionIndex) => (
                      <div
                        key={item.q}
                        className={`p-6 ${questionIndex !== category.questions.length - 1 ? 'border-b border-white/10' : ''}`}
                      >
                        <h4 className="font-semibold text-white mb-2">{item.q}</h4>
                        <p className="text-gray-300 text-sm">{item.a}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Pas trouvé votre réponse ?
            </h2>
            <p className="text-gray-300 mb-6">
              Notre équipe de support est là pour vous aider. Contactez-nous directement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
              >
                <MessageCircle className="w-4 h-4" />
                Contacter le support
              </Link>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-white font-semibold">
                <Mail className="w-4 h-4" />
                support@fitmind.ai
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
