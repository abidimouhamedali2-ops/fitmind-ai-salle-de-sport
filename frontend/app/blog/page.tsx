'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, MessageCircle, Tag } from 'lucide-react';
import Link from 'next/link';

export default function BlogPage() {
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
            <MessageCircle className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Blog</span>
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
                Blog
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Conseils, astuces et actualités sur le fitness, la nutrition et les nouvelles technologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Comment l\'IA révolutionne le coaching fitness',
                excerpt: 'Découvrez comment les technologies d\'intelligence artificielle transforment l\'approche traditionnelle du coaching sportif.',
                date: '15 Nov 2024',
                readTime: '5 min',
                category: 'IA & Fitness',
                gradient: 'from-orange-500 to-red-500',
              },
              {
                title: 'Les 10 erreurs à éviter en musculation',
                excerpt: 'Analyse des erreurs les plus fréquentes et comment les corriger pour optimiser vos progrès.',
                date: '12 Nov 2024',
                readTime: '8 min',
                category: 'Training',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                title: 'Nutrition : les bases pour débutants',
                excerpt: 'Guide complet pour comprendre les fondamentaux de la nutrition sportive et atteindre vos objectifs.',
                date: '10 Nov 2024',
                readTime: '6 min',
                category: 'Nutrition',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                title: 'HIIT vs Cardio : quel choix faire ?',
                excerpt: 'Comparaison détaillée entre entraînements HIIT et cardio traditionnel pour vous aider à choisir.',
                date: '8 Nov 2024',
                readTime: '7 min',
                category: 'Training',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                title: 'La récupération : clé de la performance',
                excerpt: 'Pourquoi le repos et la récupération sont aussi importants que l\'entraînement lui-même.',
                date: '5 Nov 2024',
                readTime: '4 min',
                category: 'Recovery',
                gradient: 'from-yellow-500 to-orange-500',
              },
              {
                title: 'Comment rester motivé sur le long terme',
                excerpt: 'Stratégies psychologiques et pratiques pour maintenir votre motivation tout au long de votre parcours.',
                date: '3 Nov 2024',
                readTime: '9 min',
                category: 'Mindset',
                gradient: 'from-indigo-500 to-purple-500',
              },
            ].map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => console.log(`Article: ${post.title}`)}
              >
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className={`px-3 py-1 rounded-full bg-gradient-to-r ${post.gradient} text-white text-xs font-semibold`}
                    >
                      {post.category}
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log(`Lire l'article: ${post.title}`);
                      }}
                      className="text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
                    >
                      Lire plus →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Restez informé
          </h2>
          <p className="text-gray-300 mb-6">
            Recevez nos derniers articles et conseils fitness directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email..."
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25">
              S'abonner
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
