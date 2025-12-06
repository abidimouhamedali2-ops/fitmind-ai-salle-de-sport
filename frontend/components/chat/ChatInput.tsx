'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, Mic } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  isLoading: boolean;
  disabled?: boolean;
  inputRef?: React.RefObject<HTMLTextAreaElement>;
}

export function ChatInput({
  value,
  onChange,
  onSend,
  onKeyPress,
  isLoading,
  disabled = false,
  inputRef,
}: ChatInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  // Auto-focus sur mount et après chaque changement - optimisé
  useEffect(() => {
    if (inputRef?.current && !disabled) {
      // Timeout réduit pour meilleure réactivité
      const timeoutId = setTimeout(() => {
        inputRef.current?.focus();
      }, 16); // ~1 frame à 60fps
      
      return () => clearTimeout(timeoutId);
    }
  }, [inputRef, disabled]);

  // Force focus quand le composant n'est plus disabled
  useEffect(() => {
    if (!disabled && !isLoading && inputRef?.current) {
      const focusTimer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
          // Forcer la visibilité
          inputRef.current.style.opacity = '1';
          inputRef.current.style.visibility = 'visible';
          inputRef.current.style.height = 'auto';
          inputRef.current.style.minHeight = '24px';
        }
      }, 50);
      
      return () => clearTimeout(focusTimer);
    }
  }, [disabled, isLoading, inputRef]);

  // Focus forcé périodique - optimisé et désactivé en production
  useEffect(() => {
    // Désactiver en production pour économiser les ressources
    if (process.env.NODE_ENV === 'development') {
      const interval = setInterval(() => {
        if (inputRef?.current && !disabled && !isLoading && document.hasFocus()) {
          inputRef.current.focus();
        }
      }, 30000); // 30 secondes en développement uniquement
      
      return () => clearInterval(interval);
    }
  }, [disabled, isLoading, inputRef]);

  return (
    <div className="relative">
      <motion.div
        animate={{
          borderColor: isFocused
            ? 'rgba(0, 217, 255, 0.5)'
            : 'rgba(255, 255, 255, 0.1)',
          boxShadow: isFocused
            ? '0 0 0 3px rgba(0, 217, 255, 0.1)'
            : 'none',
        }}
        className="relative flex items-end gap-3 p-4 rounded-2xl bg-surface/30 backdrop-blur-xl border border-border/50 transition-all"
      >
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Posez votre question ou demandez un programme..."
          disabled={disabled || isLoading}
          rows={1}
          autoFocus={true}
          className={cn(
            'flex-1 resize-none bg-transparent border-none outline-none',
            'text-text-primary placeholder:text-text-secondary',
            'text-sm leading-relaxed',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'min-h-[24px] max-h-[120px]',
            // Styles forçant la visibilité
            '!opacity-100 !visible !h-auto'
          )}
          style={{
            minHeight: '24px',
            maxHeight: '120px',
            opacity: '1',
            visibility: 'visible',
            height: 'auto'
          }}
        />

        <div className="flex items-center gap-2">
          {/* Voice Input Button (Future) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg hover:bg-surface/50 transition-colors"
            title="Enregistrement vocal (bientôt)"
            disabled
          >
            <Mic className="w-4 h-4 text-text-secondary" />
          </motion.button>

          {/* Send Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSend}
            disabled={!value.trim() || isLoading || disabled}
            className={cn(
              'p-2.5 rounded-xl transition-all',
              value.trim() && !isLoading
                ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/25'
                : 'bg-surface/50 text-text-secondary cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Helper Text */}
      <div className="mt-2 flex items-center justify-between text-xs text-text-secondary px-2">
        <span>Appuyez sur Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne</span>
        <span>{value.length} / 2000</span>
      </div>
    </div>
  );
}

