'use client';

import { motion } from 'framer-motion';
import { Target, Zap, TrendingUp, Users, Calendar, Award, Globe, Shield } from 'lucide-react';

const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Programmes personnalisés',
    description: 'Générés par IA selon vos objectifs et votre niveau',
    position: { top: '20%', left: '10%' }
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: '500+ coachs certifiés',
    description: 'Experts fitness pour vous accompagner',
    position: { top: '20%', right: '10%' }
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Couverture mondiale',
    description: 'Disponible 24/7 dans le monde entier',
    position: { top: '40%', left: '5%' }
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Impact mesurable',
    description: 'Suivi détaillé de vos progrès et performances',
    position: { top: '40%', right: '5%' }
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'IA avatar, vocal ou texte',
    description: 'Interagissez comme vous le préférez',
    position: { bottom: '30%', left: '8%' }
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Scénarios réels',
    description: 'Entraînement par simulation de situations',
    position: { bottom: '30%', right: '8%' }
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Personnalisé pour vous',
    description: 'Adapté à votre organisation et vos besoins',
    position: { bottom: '10%', left: '15%' }
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Intégration complète',
    description: 'S\'intègre parfaitement à vos outils existants',
    position: { bottom: '10%', right: '15%' }
  }
];

export function FeaturesSection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une plateforme complète qui combine expertise humaine et intelligence artificielle
          </p>
        </motion.div>

        {/* Central Hub with Connected Features */}
        <div className="relative h-[600px] mb-20">
          {/* Central Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-center text-white">
                <div className="text-lg font-bold">FITMIND</div>
                <div className="text-sm">AI</div>
              </div>
            </div>
          </motion.div>

          {/* Connection Lines and Feature Cards */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {features.map((feature, index) => {
              const centerX = 50; // percentage
              const centerY = 50; // percentage
              let featureX, featureY;
              
              // Calculate feature position based on position prop
              if (feature.position.top) {
                featureY = parseInt(feature.position.top);
              } else if (feature.position.bottom) {
                featureY = 100 - parseInt(feature.position.bottom);
              }
              
              if (feature.position.left) {
                featureX = parseInt(feature.position.left);
              } else if (feature.position.right) {
                featureX = 100 - parseInt(feature.position.right);
              }

              return (
                <motion.line
                  key={`line-${index}`}
                  x1={`${centerX}%`}
                  y1={`${centerY}%`}
                  x2={`${featureX}%`}
                  y2={`${featureY}%`}
                  stroke="#FB923C"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              );
            })}
          </svg>

          {/* Feature Cards */}
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="absolute bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-xl border border-orange-100/50 max-w-[280px] z-20"
              style={{
                top: feature.position.top || 'auto',
                bottom: feature.position.bottom || 'auto',
                left: feature.position.left || 'auto',
                right: feature.position.right || 'auto',
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg flex items-center justify-center text-white">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
              </div>
              <p className="text-gray-600 text-xs leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { value: '10,000+', label: 'Membres actifs' },
            { value: '500+', label: 'Coachs certifiés' },
            { value: '98%', label: 'Satisfaction' },
            { value: '24/7', label: 'Support IA' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-white/60 backdrop-blur-xl rounded-2xl border border-orange-100/50"
            >
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
