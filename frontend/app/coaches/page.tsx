'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Users, Star, Award, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function CoachesPage() {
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
            <span className="font-semibold text-white">Coachs IA</span>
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
                Coachs IA
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Rencontrez nos coachs virtuels spécialisés, disponibles 24/7 pour vous accompagner dans votre transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coaches Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                id: 'alex-coach',
                name: 'Alex Coach',
                specialty: 'Force & Musculation',
                rating: 4.9,
                sessions: '15,000+',
                gradient: 'from-orange-500 to-red-500',
                icon: <Award className="w-6 h-6" />,
              },
              {
                id: 'sarah-fit',
                name: 'Sarah Fit',
                specialty: 'Cardio & Endurance',
                rating: 4.8,
                sessions: '12,000+',
                gradient: 'from-purple-500 to-pink-500',
                icon: <Star className="w-6 h-6" />,
              },
              {
                id: 'mike-pro',
                name: 'Mike Pro',
                specialty: 'Nutrition & Diet',
                rating: 4.9,
                sessions: '18,000+',
                gradient: 'from-green-500 to-emerald-500',
                icon: <MessageCircle className="w-6 h-6" />,
              },
              {
                id: 'emma-yoga',
                name: 'Emma Yoga',
                specialty: 'Yoga & Flexibilité',
                rating: 4.7,
                sessions: '9,000+',
                gradient: 'from-blue-500 to-cyan-500',
                icon: <Users className="w-6 h-6" />,
              },
              {
                id: 'tom-power',
                name: 'Tom Power',
                specialty: 'HIIT & Performance',
                rating: 4.8,
                sessions: '11,000+',
                gradient: 'from-yellow-500 to-orange-500',
                icon: <Award className="w-6 h-6" />,
              },
              {
                id: 'lisa-balance',
                name: 'Lisa Balance',
                specialty: 'Bien-être & Mental',
                rating: 4.9,
                sessions: '13,000+',
                gradient: 'from-indigo-500 to-purple-500',
                icon: <Star className="w-6 h-6" />,
              },
            ].map((coach, index) => (
              <motion.div
                key={coach.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${coach.gradient} flex items-center justify-center text-white flex-shrink-0`}
                  >
                    {coach.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-1">{coach.name}</h3>
                    <p className="text-sm text-gray-300 mb-2">{coach.specialty}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-gray-300">{coach.rating}</span>
                      </div>
                      <span className="text-gray-400">{coach.sessions}</span>
                    </div>
                  </div>
                </div>
                <Link
                  href={`/coaches/${coach.id}`}
                  className="w-full py-2 px-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold text-sm text-center block"
                >
                  Choisir ce coach
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trouvez votre coach idéal
          </h2>
          <p className="text-gray-300 mb-6">
            Chaque coach IA est spécialisé pour répondre à vos besoins spécifiques.
          </p>
          <Link
            href="/start-free"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>
    </div>
  );
}
