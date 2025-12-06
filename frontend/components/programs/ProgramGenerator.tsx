'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Download, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/lib/utils/cn';

const programSchema = z.object({
  goal: z.enum(['weight_loss', 'muscle_gain', 'endurance', 'strength', 'general']),
  duration_weeks: z.number().min(4).max(24),
  frequency_per_week: z.number().min(2).max(7),
  experience_level: z.enum(['beginner', 'intermediate', 'advanced']),
  available_equipment: z.array(z.string()),
  preferences: z.string().optional(),
});

type ProgramFormData = z.infer<typeof programSchema>;

export function ProgramGenerator() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedProgram, setGeneratedProgram] = useState<any>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProgramFormData>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      goal: 'general',
      duration_weeks: 8,
      frequency_per_week: 3,
      experience_level: 'beginner',
      available_equipment: [],
    },
  });

  const onSubmit = async (data: ProgramFormData) => {
    setIsGenerating(true);
    try {
      // Appel API pour générer le programme
      const response = await fetch('/api/programs/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const program = await response.json();
      setGeneratedProgram(program);
      setStep(4); // Afficher le résultat
    } catch (error) {
      console.error('Erreur lors de la génération:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { id: 1, title: 'Objectif' },
    { id: 2, title: 'Durée & Fréquence' },
    { id: 3, title: 'Niveau & Équipement' },
    { id: 4, title: 'Résultat' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, index) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: step >= s.id ? 1.1 : 1,
                  backgroundColor: step >= s.id ? '#00D9FF' : '#1A1F3A',
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-primary transition-all"
              >
                {step > s.id ? (
                  <Check className="w-6 h-6 text-white" />
                ) : (
                  <span className="text-white font-semibold">{s.id}</span>
                )}
              </motion.div>
              <p className="mt-2 text-xs text-text-secondary">{s.title}</p>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 ${
                  step > s.id ? 'bg-primary' : 'bg-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-surface/50 backdrop-blur-xl rounded-2xl p-8 border border-border/50"
      >
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">Quel est votre objectif ?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { value: 'weight_loss', label: 'Perte de poids', icon: '🔥' },
                  { value: 'muscle_gain', label: 'Prise de masse', icon: '💪' },
                  { value: 'endurance', label: 'Endurance', icon: '🏃' },
                  { value: 'strength', label: 'Force', icon: '⚡' },
                  { value: 'general', label: 'Bien-être général', icon: '✨' },
                ].map((option) => (
                  <motion.label
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      'p-6 rounded-xl border-2 cursor-pointer transition-all',
                      watch('goal') === option.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      {...register('goal')}
                      className="hidden"
                    />
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{option.icon}</span>
                      <span className="font-semibold">{option.label}</span>
                    </div>
                  </motion.label>
                ))}
              </div>
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold"
                >
                  Suivant
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">Durée et fréquence</h2>
              {/* Form fields pour durée et fréquence */}
              <div className="space-y-4">
                <div>
                  <label className="block mb-2">Durée (semaines)</label>
                  <input
                    type="number"
                    {...register('duration_weeks', { valueAsNumber: true })}
                    className="w-full p-3 rounded-xl bg-background border border-border"
                  />
                </div>
                <div>
                  <label className="block mb-2">Séances par semaine</label>
                  <input
                    type="number"
                    {...register('frequency_per_week', { valueAsNumber: true })}
                    className="w-full p-3 rounded-xl bg-background border border-border"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-surface rounded-xl text-text-primary font-semibold"
                >
                  Précédent
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold"
                >
                  Suivant
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">Votre niveau et équipement</h2>
              {/* Form fields pour niveau et équipement */}
              <div className="flex justify-between">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-surface rounded-xl text-text-primary font-semibold"
                >
                  Précédent
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit(onSubmit)}
                  disabled={isGenerating}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold flex items-center gap-2 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Génération en cours...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Générer le programme
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 4 && generatedProgram && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold mb-6">Votre programme personnalisé</h2>
              {/* Afficher le programme généré */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">{generatedProgram.name}</h3>
                <p className="text-text-secondary">{generatedProgram.description}</p>
                {/* Détails du programme */}
              </div>
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Télécharger en PDF
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

