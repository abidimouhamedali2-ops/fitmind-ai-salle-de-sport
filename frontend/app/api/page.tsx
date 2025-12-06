'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Code, Zap, Shield, Globe, Key, FileText } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ApiPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string | null>(null);

  const endpoints = [
    {
      method: 'POST',
      path: '/api/v1/auth/login',
      description: 'Authentification utilisateur',
      parameters: ['email', 'password'],
      response: 'token, user_data',
    },
    {
      method: 'GET',
      path: '/api/v1/programs',
      description: 'Liste des programmes d\'entraînement',
      parameters: ['user_id', 'limit'],
      response: 'programs_array',
    },
    {
      method: 'POST',
      path: '/api/v1/workout/log',
      description: 'Enregistrer une séance',
      parameters: ['program_id', 'exercises', 'duration'],
      response: 'workout_id, stats',
    },
    {
      method: 'GET',
      path: '/api/v1/analytics/progress',
      description: 'Statistiques de progression',
      parameters: ['user_id', 'period'],
      response: 'progress_data',
    },
  ];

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
            <Code className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">API Documentation</span>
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
              FitMind AI
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-400 ml-4">
                API
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Intégrez la puissance de l'intelligence artificielle fitness dans vos applications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* API Key Section */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white">
                <Key className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Clé API</h2>
            </div>
            <p className="text-gray-300 mb-6">
              Obtenez votre clé API pour commencer à utiliser nos endpoints. Les clés sont disponibles pour les comptes Pro et Premium.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-mono text-sm text-gray-300">
                fitmind_api_xxxxxxxxxxxxxxxx
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25">
                Générer une clé
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Caractéristiques de l'API</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Ultra-Rapide',
                description: 'Réponses en moins de 100ms',
                gradient: 'from-orange-500 to-red-500',
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: 'Sécurisée',
                description: 'OAuth 2.0 et cryptage SSL',
                gradient: 'from-green-500 to-emerald-500',
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: 'Scalable',
                description: 'Gère des millions de requêtes',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: 'Documentation',
                description: 'Exemples et guides complets',
                gradient: 'from-purple-500 to-pink-500',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mx-auto mb-4`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Endpoints Principaux</h2>
          <div className="space-y-4">
            {endpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        endpoint.method === 'POST'
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      {endpoint.method}
                    </span>
                    <code className="text-orange-400 font-mono">{endpoint.path}</code>
                  </div>
                  <button
                    onClick={() => setSelectedEndpoint(
                      selectedEndpoint === endpoint.path ? null : endpoint.path
                    )}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {selectedEndpoint === endpoint.path ? '▼' : '▶'}
                  </button>
                </div>
                
                <p className="text-gray-300 mb-3">{endpoint.description}</p>
                
                {selectedEndpoint === endpoint.path && (
                  <div className="space-y-3 pt-3 border-t border-white/10">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Paramètres:</h4>
                      <div className="flex flex-wrap gap-2">
                        {endpoint.parameters.map((param) => (
                          <span
                            key={param}
                            className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300 font-mono"
                          >
                            {param}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Réponse:</h4>
                      <code className="text-sm text-green-400">{endpoint.response}</code>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Exemple de Code</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-black/50 border border-white/20"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-sm text-gray-300 overflow-x-auto">
              <code>{`// Exemple d'authentification
const response = await fetch('https://api.fitmind.ai/v1/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'secure_password'
  })
});

const data = await response.json();
console.log('Token:', data.token);`}</code>
            </pre>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto text-center p-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-gray-300 mb-6">
            Intégrez FitMind AI dans votre application et offrez une expérience fitness unique à vos utilisateurs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/start-free"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25"
            >
              Commencer avec l'API
            </Link>
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-white font-semibold">
              Documentation complète
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
