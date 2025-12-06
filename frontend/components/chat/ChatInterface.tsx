'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Dumbbell, Heart } from 'lucide-react';
import Link from 'next/link';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import AIAvatar3D from './AIAvatar3D';
import { useChat } from '@/lib/hooks/useChat';
import { cn } from '@/lib/utils/cn';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isLoading?: boolean;
}

export function ChatInterface() {
  const { messages, sendMessage, isLoading, error } = useChat();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current && chatContainerRef.current) {
      const container = chatContainerRef.current;
      const scrollOptions: ScrollIntoViewOptions = {
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest'
      };
      
      // Utiliser requestAnimationFrame pour un scroll plus fluide
      requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView(scrollOptions);
      });
    }
  };

  useEffect(() => {
    // Scroll immédiat puis scroll fluide pour éviter les saccades
    const immediateScroll = () => {
      if (messagesEndRef.current && chatContainerRef.current) {
        const container = chatContainerRef.current;
        container.scrollTop = container.scrollHeight;
      }
    };
    
    immediateScroll();
    
    // Scroll fluide après un court délai
    const timeoutId = setTimeout(() => {
      scrollToBottom();
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [messages, isLoading]);

  // Focus automatique sur l'input après chaque réponse
  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      const focusTimer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          // Pas de scrollIntoView pour ne pas perturber l'input fixe
        }
      }, 100);
      
      return () => clearTimeout(focusTimer);
    }
  }, [isLoading, messages.length]);

  // Focus forcé au montage et après chaque changement de l'état de chargement
  useEffect(() => {
    const focusTimer = setTimeout(() => {
      if (inputRef.current && !isLoading) {
        inputRef.current.focus();
      }
    }, 200);
    
    return () => clearTimeout(focusTimer);
  }, [isLoading]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Scroll immédiat avant l'envoi pour voir le message utilisateur
    const immediateScroll = () => {
      if (chatContainerRef.current) {
        const container = chatContainerRef.current;
        container.scrollTop = container.scrollHeight;
      }
    };
    
    immediateScroll();
    
    await sendMessage(userMessage);
    
    // Scroll fluide après la réponse
    setTimeout(() => {
      scrollToBottom();
    }, 200);
    
    // Focus back to input after sending
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  };

  // Gestion d'erreur améliorée avec fallback
  const handleSendWithErrorHandling = async () => {
    try {
      await handleSend();
    } catch (error) {
      console.error('Chat error:', error);
      // Ne pas cacher l'input en cas d'erreur
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  // Focus forcé sur l'input - fonction de secours améliorée
  const forceFocusInput = () => {
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        // Pas de scrollIntoView pour ne pas perturber l'input fixe
        // Forcer la visibilité avec styles inline
        inputRef.current.style.opacity = '1';
        inputRef.current.style.visibility = 'visible';
        inputRef.current.style.height = 'auto';
      }
    }, 50);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendWithErrorHandling();
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Sidebar avec Avatar 3D */}
      <div className="hidden lg:flex w-80 flex-col items-center justify-center p-8 border-r border-border/50 bg-surface/30 backdrop-blur-xl">
        <div className="relative w-full h-96">
          <AIAvatar3D isThinking={isLoading} />
        </div>
        <div className="mt-8 text-center space-y-2">
          <h3 className="text-lg font-semibold text-primary">FitMind AI</h3>
          <p className="text-sm text-text-secondary">
            Votre coach personnel intelligent
          </p>
        </div>
      </div>

      {/* Zone de Chat Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-border/50 bg-surface/50 backdrop-blur-xl flex items-center px-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">Chat avec FitMind AI</h2>
              <p className="text-xs text-text-secondary">
                {isLoading ? 'En train de réfléchir...' : 'En ligne'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages Container - SCROLL SEULEMENT SUR LES MESSAGES */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-6 py-8 space-y-6 scroll-smooth pb-32"
          style={{ scrollBehavior: 'smooth', scrollPaddingBottom: '2rem' }}
        >
          {/* Welcome screen - toujours visible même avec des messages */}
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-full text-center space-y-4"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Bienvenue sur FitMind AI
                </h3>
                <p className="text-text-secondary max-w-md">
                  Posez-moi vos questions sur le fitness, la nutrition ou
                  demandez-moi de créer un programme personnalisé !
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                {[
                  'Créer un programme de musculation',
                  'Plan alimentaire pour perdre du poids',
                  'Conseils pour améliorer ma condition',
                  'Exercices pour débutants',
                ].map((suggestion, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => {
                      setInputValue(suggestion);
                      // Focus back to input after setting value
                      setTimeout(() => {
                        inputRef.current?.focus();
                      }, 100);
                      // Auto-send the suggestion after a short delay
                      setTimeout(() => {
                        handleSendWithErrorHandling();
                      }, 200);
                    }}
                    className="p-4 rounded-xl bg-surface/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-surface transition-all text-left text-sm"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Messages - toujours affichés */}
          <AnimatePresence>
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                index={index}
              />
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 bg-surface/50 backdrop-blur-sm rounded-2xl rounded-tl-sm p-4 border border-border/50">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-primary"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area - POSITION FIXE EN BAS */}
        <div className="sticky bottom-0 border-t border-border/50 bg-surface/50 backdrop-blur-xl p-4 z-10">
          {/* Toujours visible, même pendant le chargement */}
          <div className="relative">
            <ChatInput
              value={inputValue}
              onChange={setInputValue}
              onSend={handleSendWithErrorHandling}
              onKeyPress={handleKeyPress}
              isLoading={isLoading}
              disabled={isLoading}
              inputRef={inputRef}
            />
            
            {/* Message d'erreur utilisateur-friendly */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-12 left-0 right-0 p-2 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs"
              >
                ⚠️ {error} - Réessayez ou contactez le support
              </motion.div>
            )}
            
            {/* Bouton de secours pour forcer le focus (debug) */}
            {process.env.NODE_ENV === 'development' && (
              <button
                onClick={forceFocusInput}
                className="absolute -top-8 right-0 text-xs text-text-secondary hover:text-text-primary"
              >
                🎯 Focus
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

