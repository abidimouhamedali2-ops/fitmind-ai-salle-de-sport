'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Lock, User, Target, Check, Eye, EyeOff, UserPlus, Dumbbell, Heart, Brain } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import { emailService } from '@/lib/api/email';

interface UnifiedFormData {
  // Étape 1: Informations de base
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  
  // Étape 2: Objectifs fitness
  fitnessGoal: string;
  currentLevel: string;
  targetWeight?: string;
  workoutFrequency: string;
  
  // Étape 3: Préférences
  preferredWorkoutTime: string;
  hasInjuries: string;
  equipment: string[];
  role: 'client' | 'coach';
  
  // Marketing
  newsletter: boolean;
  termsAccepted: boolean;
}

export default function RegisterUnifiedPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<UnifiedFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    fitnessGoal: '',
    currentLevel: '',
    targetWeight: '',
    workoutFrequency: '',
    preferredWorkoutTime: '',
    hasInjuries: 'no',
    equipment: [],
    role: 'client',
    newsletter: false,
    termsAccepted: false,
  });

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [authLoading, isAuthenticated, router]);

  const fitnessGoals = [
    { id: 'muscle_gain', label: 'Prise de masse', icon: Dumbbell, color: 'from-blue-500 to-cyan-500' },
    { id: 'weight_loss', label: 'Perte de poids', icon: Heart, color: 'from-green-500 to-emerald-500' },
    { id: 'endurance', label: 'Endurance', icon: Brain, color: 'from-purple-500 to-pink-500' },
    { id: 'general_fitness', label: 'Forme générale', icon: User, color: 'from-orange-500 to-red-500' },
  ];

  const levels = [
    { id: 'beginner', label: 'Débutant', description: 'Je débute ou reprends le sport' },
    { id: 'intermediate', label: 'Intermédiaire', description: 'Je pratique régulièrement' },
    { id: 'advanced', label: 'Avancé', description: 'Je suis très expérimenté' },
  ];

  const frequencies = [
    { id: '1-2', label: '1-2 fois par semaine' },
    { id: '3-4', label: '3-4 fois par semaine' },
    { id: '5+', label: '5+ fois par semaine' },
  ];

  const equipmentOptions = [
    { id: 'none', label: 'Aucun équipement' },
    { id: 'basic', label: 'Élastiques, poids légers' },
    { id: 'home_gym', label: 'Salle de sport à domicile' },
    { id: 'full_gym', label: 'Salle de sport complète' },
  ];

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.firstName && formData.lastName && formData.email && 
                formData.password && formData.confirmPassword && 
                formData.password === formData.confirmPassword &&
                formData.password.length >= 8);
      case 2:
        return !!(formData.fitnessGoal && formData.currentLevel && formData.workoutFrequency);
      case 3:
        return !!(formData.preferredWorkoutTime && formData.termsAccepted);
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    } else {
      setError('Veuillez remplir tous les champs obligatoires');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulation d'inscription - à remplacer avec vraie API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Inscription avec données:', formData);
      
      // Envoyer l'email de bienvenue
      try {
        const emailResponse = await emailService.sendWelcomeEmail({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          fitnessGoal: formData.fitnessGoal,
          plan: formData.workoutFrequency
        });
        
        console.log('Email de bienvenue envoyé:', emailResponse);
        
        if (emailResponse.success) {
          // Afficher un message de succès pour l'email
          console.log('✅ Email de bienvenue envoyé à', formData.email);
        }
      } catch (emailError) {
        console.warn('Email non envoyé (développement):', emailError);
        // Ne pas bloquer l'inscription si l'email échoue
      }
      
      // Simuler succès
      setSuccess(true);
      
      // Redirection après 2 secondes
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l\'inscription');
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: keyof UnifiedFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const toggleEquipment = (equipmentId: string) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipmentId)
        ? prev.equipment.filter(id => id !== equipmentId)
        : [...prev.equipment, equipmentId]
    }));
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Inscription réussie !</h1>
          <p className="text-gray-300 mb-6">
            Bienvenue sur FitMind AI ! Redirection vers votre tableau de bord...
          </p>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2 }}
              className="h-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    );
  }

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
            <UserPlus className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Inscription</span>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-12 px-6 min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      currentStep >= step
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-400'
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div
                      className={`w-20 h-1 mx-2 transition-all duration-300 ${
                        currentStep > step ? 'bg-gradient-to-r from-orange-500 to-pink-500' : 'bg-white/10'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm">
              <span className={`text-gray-400 ${currentStep === 1 ? 'text-orange-400 font-semibold' : ''}`}>
                Informations personnelles
              </span>
              <span className={`text-gray-400 ${currentStep === 2 ? 'text-orange-400 font-semibold' : ''}`}>
                Objectifs fitness
              </span>
              <span className={`text-gray-400 ${currentStep === 3 ? 'text-orange-400 font-semibold' : ''}`}>
                Préférences
              </span>
            </div>
          </div>

          {/* Form Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8"
          >
            {/* Étape 1: Informations personnelles */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Créez votre compte</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Prénom</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Jean"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Nom</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Dupont"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="jean.dupont@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Mot de passe</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={(e) => updateFormData('password', e.target.value)}
                      className="w-full pl-12 pr-12 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Min 8 caractères"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Confirmer le mot de passe</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                      className={`w-full pl-12 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 ${
                        formData.confirmPassword && formData.password !== formData.confirmPassword
                          ? 'border-red-500'
                          : 'border-white/20'
                      }`}
                      placeholder="Confirmez votre mot de passe"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-red-400 text-sm mt-1">Les mots de passe ne correspondent pas</p>
                  )}
                </div>
              </div>
            )}

            {/* Étape 2: Objectifs fitness */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Vos objectifs fitness</h2>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Quel est votre objectif principal ?</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fitnessGoals.map((goal) => {
                      const Icon = goal.icon;
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => updateFormData('fitnessGoal', goal.id)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            formData.fitnessGoal === goal.id
                              ? 'border-orange-500 bg-orange-500/10'
                              : 'border-white/20 bg-white/5 hover:border-white/40'
                          }`}
                        >
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${goal.color} flex items-center justify-center mx-auto mb-3`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <p className="font-semibold text-white">{goal.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Votre niveau actuel</label>
                  <div className="space-y-3">
                    {levels.map((level) => (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() => updateFormData('currentLevel', level.id)}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          formData.currentLevel === level.id
                            ? 'border-orange-500 bg-orange-500/10'
                            : 'border-white/20 bg-white/5 hover:border-white/40'
                        }`}
                      >
                        <p className="font-semibold text-white">{level.label}</p>
                        <p className="text-sm text-gray-400">{level.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Fréquence d'entraînement souhaitée</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {frequencies.map((freq) => (
                      <button
                        key={freq.id}
                        type="button"
                        onClick={() => updateFormData('workoutFrequency', freq.id)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.workoutFrequency === freq.id
                            ? 'border-orange-500 bg-orange-500/10'
                            : 'border-white/20 bg-white/5 hover:border-white/40'
                        }`}
                      >
                        <p className="font-semibold text-white">{freq.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Étape 3: Préférences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Vos préférences</h2>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Quel est votre rôle ?</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => updateFormData('role', 'client')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.role === 'client'
                          ? 'border-orange-500 bg-orange-500/10'
                          : 'border-white/20 bg-white/5 hover:border-white/40'
                      }`}
                    >
                      <User className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                      <p className="font-semibold text-white">Client</p>
                      <p className="text-sm text-gray-400">Je veux être coaché</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateFormData('role', 'coach')}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.role === 'coach'
                          ? 'border-orange-500 bg-orange-500/10'
                          : 'border-white/20 bg-white/5 hover:border-white/40'
                      }`}
                    >
                      <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                      <p className="font-semibold text-white">Coach</p>
                      <p className="text-sm text-gray-400">Je veux coacher</p>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Moment préféré pour l'entraînement</label>
                  <select
                    value={formData.preferredWorkoutTime}
                    onChange={(e) => updateFormData('preferredWorkoutTime', e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="" className="bg-gray-900">Sélectionnez...</option>
                    <option value="morning" className="bg-gray-900">Matin (6h-9h)</option>
                    <option value="midday" className="bg-gray-900">Midi (11h-14h)</option>
                    <option value="evening" className="bg-gray-900">Soir (17h-20h)</option>
                    <option value="night" className="bg-gray-900">Nuit (21h-23h)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-4">Équipement disponible</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {equipmentOptions.map((equipment) => (
                      <button
                        key={equipment.id}
                        type="button"
                        onClick={() => toggleEquipment(equipment.id)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.equipment.includes(equipment.id)
                            ? 'border-orange-500 bg-orange-500/10'
                            : 'border-white/20 bg-white/5 hover:border-white/40'
                        }`}
                      >
                        <p className="font-medium text-white text-sm">{equipment.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.newsletter}
                      onChange={(e) => updateFormData('newsletter', e.target.checked)}
                      className="w-5 h-5 rounded border-white/20 bg-white/10 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-gray-300">Recevoir des conseils fitness par email</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.termsAccepted}
                      onChange={(e) => updateFormData('termsAccepted', e.target.checked)}
                      className="w-5 h-5 rounded border-white/20 bg-white/10 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-gray-300">
                      J'accepte les{' '}
                      <Link href="/terms" className="text-orange-400 hover:text-orange-300 underline">
                        conditions générales
                      </Link>{' '}
                      et la{' '}
                      <Link href="/privacy" className="text-orange-400 hover:text-orange-300 underline">
                        politique de confidentialité
                      </Link>
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Error Display */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  currentStep === 1
                    ? 'text-gray-500 cursor-not-allowed'
                    : 'text-white hover:text-orange-400'
                }`}
              >
                Précédent
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={isLoading || !validateStep(currentStep)}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2" />
                    Traitement...
                  </>
                ) : currentStep === 3 ? (
                  'Créer mon compte'
                ) : (
                  'Suivant'
                )}
              </button>
            </div>
          </motion.div>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-gray-400">
              Déjà un compte ?{' '}
              <Link href="/login" className="text-orange-400 hover:text-orange-300 font-semibold">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
