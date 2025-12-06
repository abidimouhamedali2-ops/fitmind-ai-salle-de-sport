'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Target, Zap, TrendingUp, LogOut } from 'lucide-react';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { useAuth } from '@/lib/hooks/useAuth';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth(true, '/login');

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div className="border-b border-border/50 bg-surface/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Tableau de bord</h1>
                <p className="text-sm text-text-secondary">Bienvenue sur FitMind AI</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface/50 border border-border/50 hover:bg-surface/70 transition-colors text-text-primary"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="mb-8">
          <StatsCards />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Section - Takes 2 columns */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface/30 backdrop-blur-xl rounded-2xl border border-border/50 overflow-hidden h-[600px]"
            >
              <ChatInterface />
            </motion.div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface/30 backdrop-blur-xl rounded-2xl p-6 border border-border/50"
            >
              <h2 className="text-xl font-semibold mb-4">Actions rapides</h2>
              <div className="space-y-3">
                {[
                  {
                    icon: <Target className="w-5 h-5" />,
                    title: 'Créer un programme',
                    description: 'Générer un plan personnalisé',
                    gradient: 'from-primary to-cyan-500',
                  },
                  {
                    icon: <Calendar className="w-5 h-5" />,
                    title: 'Planifier une séance',
                    description: 'Ajouter à votre calendrier',
                    gradient: 'from-secondary to-purple-500',
                  },
                  {
                    icon: <TrendingUp className="w-5 h-5" />,
                    title: 'Voir mes progrès',
                    description: 'Analyser mes performances',
                    gradient: 'from-amber-500 to-orange-500',
                  },
                ].map((action, index) => (
                  <motion.button
                    key={action.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="w-full p-4 rounded-xl bg-background/50 border border-border/50 hover:border-primary/50 transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white`}
                      >
                        {action.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm">{action.title}</h3>
                        <p className="text-xs text-text-secondary">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Motivation Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-6 border border-primary/20"
            >
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Motivation du jour</h3>
              <p className="text-sm text-text-secondary">
                "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage
                de continuer qui compte."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}


