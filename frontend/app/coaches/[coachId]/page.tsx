'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Star, Clock, Users, Target, Award, Calendar, MessageCircle, Play } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CoachProfile {
  id: string;
  name: string;
  specialty: string;
  description: string;
  rating: number;
  sessions: string;
  experience: string;
  gradient: string;
  icon: React.ReactNode;
  programs: Array<{
    title: string;
    duration: string;
    level: string;
    price: string;
    description: string;
    features: string[];
  }>;
  testimonials: Array<{
    name: string;
    text: string;
    rating: number;
    date: string;
  }>;
  availability: string[];
}

export default function CoachProfilePage() {
  const router = useRouter();
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [coachId, setCoachId] = useState<string>('');

  useEffect(() => {
    const id = window.location.pathname.split('/').pop();
    setCoachId(id || '');
  }, []);

  const coaches: Record<string, CoachProfile> = {
    'sarah-mentor': {
      id: 'sarah-mentor',
      name: 'Sarah Mentor',
      specialty: 'Coach Nutrition',
      description: 'Spécialiste en nutrition sportive et perte de poids durable avec plus de 10 ans d\'expérience.',
      rating: 4.9,
      sessions: '2,500+',
      experience: '10+ ans',
      gradient: 'from-purple-500 to-pink-500',
      icon: <Target className="w-8 h-8" />,
      programs: [
        {
          title: 'Programme Perte de Poids',
          duration: '12 semaines',
          level: 'Débutant à Intermédiaire',
          price: '99€/mois',
          description: 'Programme complet avec suivi nutritionnel personnalisé et plan d\'entraînement adapté.',
          features: [
            'Plan alimentaire personnalisé',
            'Suivi hebdomadaire',
            'Recettes healthy',
            'Support 24/7',
            'Application mobile'
          ]
        },
        {
          title: 'Nutrition Avancée',
          duration: '8 semaines',
          level: 'Intermédiaire à Avancé',
          price: '149€/mois',
          description: 'Pour les sportifs souhaitant optimiser leur performance via la nutrition.',
          features: [
            'Analyse métabolique',
            'Plan de compétition',
            'Supplémentation',
            'Suivi biométrique',
            'Consultations vidéo'
          ]
        }
      ],
      testimonials: [
        {
          name: 'Marie L.',
          text: 'Sarah m\'a aidée à perdre 15kg en 4 mois. Son approche est vraiment personnalisée !',
          rating: 5,
          date: 'Il y a 2 semaines'
        },
        {
          name: 'Thomas B.',
          text: 'Excellente coach, très disponible et compétente. Les résultats sont au rendez-vous.',
          rating: 5,
          date: 'Il y a 1 mois'
        }
      ],
      availability: ['Lundi 9h-17h', 'Mercredi 9h-17h', 'Vendredi 9h-17h']
    },
    'mike-strength': {
      id: 'mike-strength',
      name: 'Mike Strength',
      specialty: 'Coach Musculation',
      description: 'Expert en prise de masse et préparation physique, ancien athlète professionnel.',
      rating: 4.8,
      sessions: '3,200+',
      experience: '8+ ans',
      gradient: 'from-blue-500 to-cyan-500',
      icon: <Target className="w-8 h-8" />,
      programs: [
        {
          title: 'Prise de Masse',
          duration: '16 semaines',
          level: 'Intermédiaire',
          price: '89€/mois',
          description: 'Programme complet pour une prise de masse saine et durable.',
          features: [
            'Programme sur-mesure',
            'Plan nutritionnel',
            'Suivi de progression',
            'Vidéos explicatives',
            'Correction technique'
          ]
        },
        {
          title: 'Force Maximale',
          duration: '12 semaines',
          level: 'Avancé',
          price: '129€/mois',
          description: 'Programme intensif pour atteindre votre potentiel de force maximale.',
          features: [
            'Périodisation avancée',
            'Analyse biomécanique',
            'Plan de récupération',
            'Suivi performance',
            'Coaching vidéo'
          ]
        }
      ],
      testimonials: [
        {
          name: 'Alex K.',
          text: 'Mike m\'a transformé en 6 mois. +8kg de masse propre, incroyable !',
          rating: 5,
          date: 'Il y a 3 semaines'
        },
        {
          name: 'Sophie M.',
          text: 'Coach très professionnel, résultats garantis. Je recommande vivement.',
          rating: 5,
          date: 'Il y a 2 mois'
        }
      ],
      availability: ['Mardi 8h-16h', 'Jeudi 8h-16h', 'Samedi 10h-14h']
    },
    'lisa-cardio': {
      id: 'lisa-cardio',
      name: 'Lisa Cardio',
      specialty: 'Coach Cardio',
      description: 'Spécialiste en endurance et préparation cardio, marathonienne et coach certifiée.',
      rating: 4.9,
      sessions: '1,800+',
      experience: '7+ ans',
      gradient: 'from-green-500 to-emerald-500',
      icon: <Target className="w-8 h-8" />,
      programs: [
        {
          title: 'Marathon Débutant',
          duration: '20 semaines',
          level: 'Débutant',
          price: '79€/mois',
          description: 'Programme complet pour préparer votre premier marathon en toute sécurité.',
          features: [
            'Plan d\'entraînement progressif',
            'Conseils récupération',
            'Plan nutritionnel',
            'Suivi distance',
            'Groupes de soutien'
          ]
        },
        {
          title: 'Performance Maximale',
          duration: '16 semaines',
          level: 'Avancé',
          price: '119€/mois',
          description: 'Pour les coureurs expérimentés cherchant à battre leurs records.',
          features: [
            'Périodisation scientifique',
            'Analyse VMA',
            'Plan compétition',
            'Suivi GPS',
            'Coaching personnalisé'
          ]
        }
      ],
      testimonials: [
        {
          name: 'Julie P.',
          text: 'Lisa m\'a permis de terminer mon premier marathon. Super coach !',
          rating: 5,
          date: 'Il y a 1 semaine'
        },
        {
          name: 'Nicolas R.',
          text: 'Programme très bien structuré. J\'ai amélioré mon temps de 15 minutes.',
          rating: 5,
          date: 'Il y a 1 mois'
        }
      ],
      availability: ['Lundi 7h-15h', 'Mercredi 7h-15h', 'Dimanche 8h-12h']
    },
    'david-flex': {
      id: 'david-flex',
      name: 'David Flex',
      specialty: 'Coach Yoga',
      description: 'Maître yogi certifié, spécialisé en yoga thérapeutique et méditation.',
      rating: 4.7,
      sessions: '1,200+',
      experience: '12+ ans',
      gradient: 'from-orange-500 to-red-500',
      icon: <Target className="w-8 h-8" />,
      programs: [
        {
          title: 'Yoga Débutant',
          duration: '8 semaines',
          level: 'Débutant',
          price: '69€/mois',
          description: 'Introduction progressive au yoga pour améliorer flexibilité et bien-être.',
          features: [
            'Postures de base',
            'Techniques respiration',
            'Méditation guidée',
            'Vidéos HD',
            'Suivi personnel'
          ]
        },
        {
          title: 'Yoga Avancé',
          duration: '12 semaines',
          level: 'Intermédiaire à Avancé',
          price: '99€/mois',
          description: 'Pour approfondir votre pratique et maîtriser les postures avancées.',
          features: [
            'Postures avancées',
            'Vinyasa flow',
            'Yoga thérapeutique',
            'Ateliers en ligne',
            'Formation complète'
          ]
        }
      ],
      testimonials: [
        {
          name: 'Claire D.',
          text: 'David m\'a appris à gérer mon stress grâce au yoga. Transformateur !',
          rating: 5,
          date: 'Il y a 2 semaines'
        },
        {
          name: 'Marc L.',
          text: 'Excellent professeur, très pédagogue. Je recommande vivement.',
          rating: 5,
          date: 'Il y a 3 semaines'
        }
      ],
      availability: ['Mardi 10h-18h', 'Jeudi 10h-18h', 'Samedi 14h-18h']
    }
  };

  const coach = coaches[coachId] || coaches['sarah-mentor'];

  const handleProgramSelect = (programTitle: string) => {
    setSelectedProgram(programTitle);
  };

  const handleStartProgram = () => {
    // Rediriger vers l'inscription avec le programme sélectionné
    router.push(`/register-unified?coach=${coachId}&program=${selectedProgram}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/coaches"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux coachs
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white">{coach.name}</span>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Coach Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${coach.gradient} flex items-center justify-center text-white`}
                  >
                    {coach.icon}
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{coach.name}</h1>
                    <p className="text-xl text-orange-400 mb-2">{coach.specialty}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="text-white font-semibold">{coach.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-300">{coach.sessions}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-300">{coach.experience}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {coach.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {coach.availability.map((slot) => (
                    <span key={slot} className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-gray-300">
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="lg:w-96">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/20 backdrop-blur-xl">
                  <h3 className="text-xl font-bold text-white mb-4">Disponibilités</h3>
                  <div className="space-y-3 mb-6">
                    {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map((day) => (
                      <div key={day} className="flex items-center justify-between">
                        <span className="text-gray-300">{day}</span>
                        <div className="flex gap-2">
                          {['9h', '14h', '17h'].map((time) => (
                            <button
                              key={time}
                              className="px-3 py-1 bg-white/10 hover:bg-orange-500/20 border border-white/20 hover:border-orange-500 rounded-lg text-sm text-gray-300 hover:text-white transition-colors"
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold">
                    Prendre rendez-vous
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Programs Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-8">Programmes disponibles</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {coach.programs.map((program) => (
                <div
                  key={program.title}
                  className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedProgram === program.title
                      ? 'border-orange-500 bg-orange-500/10'
                      : 'border-white/20 bg-white/5 hover:border-white/40'
                  }`}
                  onClick={() => handleProgramSelect(program.title)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{program.title}</h3>
                      <p className="text-gray-300 text-sm mb-3">{program.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-400">
                          <Clock className="w-4 h-4 inline mr-1" />
                          {program.duration}
                        </span>
                        <span className="text-gray-400">{program.level}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-400">{program.price}</p>
                    </div>
                  </div>
                  
                  {selectedProgram === program.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-4 pt-4 border-t border-white/20"
                    >
                      <h4 className="font-semibold text-white mb-3">Ce programme inclut :</h4>
                      <ul className="space-y-2 mb-6">
                        {program.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-gray-300 text-sm">
                            <div className="w-2 h-2 rounded-full bg-orange-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartProgram();
                        }}
                        className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold"
                      >
                        Commencer ce programme
                      </button>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-8">Témoignages clients</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {coach.testimonials.map((testimonial, index) => (
                <div key={index} className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{testimonial.name}</span>
                    <span className="text-sm text-gray-400">{testimonial.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
