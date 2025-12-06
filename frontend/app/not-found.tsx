'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-6">
            <div className="max-w-2xl w-full text-center">
                {/* Animated 404 */}
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <h1 className="text-[150px] md:text-[200px] font-bold leading-none">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-red-500 to-pink-500">
                            404
                        </span>
                    </h1>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Page non trouvée
                    </h2>
                    <p className="text-lg text-gray-400 max-w-md mx-auto">
                        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Link
                        href="/"
                        className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
                    >
                        <Home className="w-5 h-5" />
                        Retour à l'accueil
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="group flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Page précédente
                    </button>
                </motion.div>

                {/* Illustration (optional) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="mt-16"
                >
                    <div className="relative w-64 h-64 mx-auto">
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
                        <div className="relative flex items-center justify-center h-full">
                            <Search className="w-32 h-32 text-gray-700" />
                        </div>
                    </div>
                </motion.div>

                {/* Helpful Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="mt-16"
                >
                    <p className="text-sm text-gray-500 mb-4">Liens utiles :</p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link href="/features" className="text-orange-400 hover:text-orange-300 transition-colors">
                            Fonctionnalités
                        </Link>
                        <Link href="/pricing" className="text-orange-400 hover:text-orange-300 transition-colors">
                            Tarifs
                        </Link>
                        <Link href="/contact" className="text-orange-400 hover:text-orange-300 transition-colors">
                            Contact
                        </Link>
                        <Link href="/help" className="text-orange-400 hover:text-orange-300 transition-colors">
                            Centre d'aide
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
