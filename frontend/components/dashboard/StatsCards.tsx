'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Target, Zap } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface StatCard {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ReactNode;
  gradient: string;
}

const stats: StatCard[] = [
  {
    title: 'Séances complétées',
    value: 24,
    change: '+12% ce mois',
    icon: <Calendar className="w-6 h-6" />,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Objectifs atteints',
    value: '75%',
    change: '+5% cette semaine',
    icon: <Target className="w-6 h-6" />,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Streak actuel',
    value: '7 jours',
    change: 'Record: 30 jours',
    icon: <Zap className="w-6 h-6" />,
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Progression',
    value: '+8.5kg',
    change: 'Force totale',
    icon: <TrendingUp className="w-6 h-6" />,
    gradient: 'from-green-500 to-emerald-500',
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className={cn(
            'relative p-6 rounded-2xl bg-surface/50 backdrop-blur-xl',
            'border border-border/50 overflow-hidden',
            'hover:border-primary/50 transition-all'
          )}
        >
          {/* Gradient Background */}
          <div
            className={cn(
              'absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20',
              `bg-gradient-to-br ${stat.gradient}`
            )}
          />

          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div
                className={cn(
                  'p-3 rounded-xl bg-gradient-to-br',
                  stat.gradient,
                  'text-white'
                )}
              >
                {stat.icon}
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-3xl font-bold text-text-primary">{stat.value}</p>
              <p className="text-sm text-text-secondary">{stat.title}</p>
              {stat.change && (
                <p className="text-xs text-primary mt-2">{stat.change}</p>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

