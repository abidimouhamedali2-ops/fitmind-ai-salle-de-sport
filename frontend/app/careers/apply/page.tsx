'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Upload, Briefcase, MapPin, DollarSign, Clock, Send } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface JobApplication {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  coverLetter: string;
  cv: File | null;
  jobId: string;
}

export default function CareerApplyPage() {
  const [formData, setFormData] = useState<JobApplication>({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    coverLetter: '',
    cv: null,
    jobId: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    // Récupérer le jobId depuis l'URL si présent
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('jobId');
    if (jobId) {
      setFormData(prev => ({ ...prev, jobId }));
    }
  }, []);

  const jobs = [
    {
      id: 'frontend-dev',
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'Paris / Remote',
      type: 'Full-time',
      salary: '60k-80k€',
    },
    {
      id: 'ml-engineer',
      title: 'Machine Learning Engineer',
      department: 'AI Research',
      location: 'Remote',
      type: 'Full-time',
      salary: '70k-90k€',
    },
    {
      id: 'fitness-coach',
      title: 'Fitness Coach',
      department: 'Coaching',
      location: 'Paris',
      type: 'Full-time',
      salary: '40k-55k€',
    },
    {
      id: 'product-designer',
      title: 'Product Designer',
      department: 'Design',
      location: 'Paris / Remote',
      type: 'Full-time',
      salary: '50k-70k€',
    },
  ];

  const selectedJob = jobs.find(job => job.id === formData.jobId);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simuler l'upload
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setFormData(prev => ({ ...prev, cv: file }));
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simuler l'envoi
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Candidature soumise:', { ...formData, job: selectedJob });
    setIsSubmitting(false);
    
    // Rediriger vers une page de confirmation
    window.location.href = '/careers/thank-you';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux offres
          </Link>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Postuler</span>
          </div>
        </div>
      </div>

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Candidature Spontanée
            </h1>
            <p className="text-gray-300">
              Rejoignez l'aventure FitMind AI et aidez-nous à révolutionner le fitness avec l'intelligence artificielle.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Sélection du poste */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-xl font-bold text-white mb-6">Poste souhaité</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.map((job) => (
                  <label
                    key={job.id}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.jobId === job.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-white/20 bg-white/5 hover:border-white/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="jobId"
                      value={job.id}
                      checked={formData.jobId === job.id}
                      onChange={(e) => setFormData({ ...formData, jobId: e.target.value })}
                      className="sr-only"
                    />
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-white mb-1">{job.title}</h3>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <Briefcase className="w-3 h-3" />
                            {job.department}
                          </div>
                          <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <MapPin className="w-3 h-3" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <DollarSign className="w-3 h-3" />
                            {job.salary}
                          </div>
                        </div>
                      </div>
                      <div className="w-5 h-5 rounded-full border-2 border-orange-500 flex items-center justify-center">
                        {formData.jobId === job.id && (
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                        )}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </motion.div>

            {/* Informations personnelles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-xl font-bold text-white mb-6">Informations personnelles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Nom complet</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="jean.dupont@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Téléphone</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">LinkedIn (optionnel)</label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="https://linkedin.com/in/jeandupont"
                  />
                </div>
              </div>
            </motion.div>

            {/* Upload CV */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-xl font-bold text-white mb-6">Votre CV</h2>
              <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center">
                <Upload className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                <p className="text-white mb-2">Glissez votre CV ici ou cliquez pour sélectionner</p>
                <p className="text-gray-400 text-sm mb-4">PDF, DOC, DOCX (Max 5MB)</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="cv-upload"
                />
                <label
                  htmlFor="cv-upload"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 rounded-xl text-white font-semibold cursor-pointer hover:bg-orange-600 transition-colors"
                >
                  Sélectionner un fichier
                </label>
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mt-4">
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                    <p className="text-gray-400 text-sm mt-2">{uploadProgress}%</p>
                  </div>
                )}
                {formData.cv && (
                  <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <p className="text-green-400 text-sm">✓ {formData.cv.name} téléchargé</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Lettre de motivation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <h2 className="text-xl font-bold text-white mb-6">Lettre de motivation</h2>
              <textarea
                required
                rows={6}
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                placeholder="Pourquoi voulez-vous rejoindre FitMind AI ? Qu'apportez-vous à l'équipe ?"
              />
            </motion.div>

            {/* Soumission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <button
                type="submit"
                disabled={isSubmitting || !formData.cv}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl text-white font-semibold shadow-lg shadow-orange-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Envoyer ma candidature
                  </>
                )}
              </button>
              <p className="text-gray-400 text-sm mt-4">
                Nous vous répondrons sous 48h.
              </p>
            </motion.div>
          </form>
        </div>
      </div>
    </div>
  );
}
