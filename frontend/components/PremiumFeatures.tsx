'use client';

import { motion } from 'framer-motion';
import { Brain, Target, Zap, Heart, Users, Globe, Award, Shield, BarChart3, Clock, Star, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'Coach IA Avancé',
    description: 'Intelligence artificielle qui apprend et s\'adapte à votre corps et vos objectifs',
    gradient: 'from-purple-500 to-pink-500',
    delay: 0
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Programmes sur Mesure',
    description: 'Plans d\'entraînement personnalisés générés par IA selon vos besoins spécifiques',
    gradient: 'from-orange-500 to-red-500',
    delay: 0.1
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Suivi Santé',
    description: 'Monitoring complet de vos performances, récupération et métriques de santé',
    gradient: 'from-red-500 to-pink-500',
    delay: 0.2
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Résultats Accélérés',
    description: 'Optimisation en temps réel pour des résultats 3x plus rapides',
    gradient: 'from-yellow-500 to-orange-500',
    delay: 0.3
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Communauté Active',
    description: 'Rejoignez 10,000+ athlètes et coachs pour vous motiver',
    gradient: 'from-blue-500 to-purple-500',
    delay: 0.4
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Accessibilité Totale',
    description: 'Disponible 24/7 sur tous vos appareils où que vous soyez',
    gradient: 'from-green-500 to-teal-500',
    delay: 0.5
  }
];

const stats = [
  { value: '10,000+', label: 'Utilisateurs Actifs', icon: <Users className="w-6 h-6" /> },
  { value: '500+', label: 'Coachs Certifiés', icon: <Award className="w-6 h-6" /> },
  { value: '98%', label: 'Satisfaction', icon: <Star className="w-6 h-6" /> },
  { value: '24/7', label: 'Support IA', icon: <Clock className="w-6 h-6" /> }
];

export function PremiumFeatures() {
  return (
    <section id="features" className="relative py-24 px-6 bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-orange-600/10 to-pink-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/2 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 mb-6"
          >
            <Star className="w-5 h-5 text-orange-400" />
            <span className="text-orange-300 font-medium">Fonctionnalités Premium</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            La Puissance de l'IA
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
              Au Service de Votre Fitness
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez notre technologie de pointe qui révolutionne le coaching fitness personnel
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-orange-500/30 transition-all duration-300">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                
                {/* Hover effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group"
              >
                <div className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-orange-500/30 transition-all duration-300 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-300 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Advanced Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Technologies
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
              d'Avant-Garde
            </span>
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white">Machine Learning Avancé</h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Nos algorithmes de deep learning analysent millions de points de données pour créer des programmes d'entraînement ultra-personnalisés qui évoluent avec vous.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl border border-orange-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white">Analytics en Temps Réel</h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Suivez vos progrès avec des dashboards interactifs et des prédictions intelligentes pour optimiser chaque séance d'entraînement.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
