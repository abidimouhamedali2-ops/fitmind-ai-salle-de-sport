'use client';

import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { MarkdownRenderer } from './MarkdownRenderer';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MessageBubbleProps {
  message: Message;
  index: number;
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        ease: [0.23, 1, 0.32, 1],
      }}
      className={cn(
        'flex items-start gap-3',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.05 + 0.1, type: 'spring' }}
        className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
          isUser
            ? 'bg-gradient-to-br from-primary to-primary/70'
            : 'bg-gradient-to-br from-secondary to-secondary/70'
        )}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Sparkles className="w-5 h-5 text-white" />
        )}
      </motion.div>

      {/* Message Content */}
      <motion.div
        className={cn(
          'max-w-[70%] md:max-w-[60%] rounded-2xl p-4 backdrop-blur-sm border',
          isUser
            ? 'bg-primary/10 border-primary/20 rounded-tr-sm'
            : 'bg-surface/50 border-border/50 rounded-tl-sm'
        )}
      >
        <div
          className={cn(
            'text-sm leading-relaxed',
            isUser ? 'text-text-primary' : 'text-text-primary'
          )}
        >
          <MarkdownRenderer content={message.content} />
        </div>
        <div
          className={cn(
            'text-xs mt-2 opacity-60',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

