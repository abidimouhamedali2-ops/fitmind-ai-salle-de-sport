'use client';

import { lazy, Suspense, ComponentType, useState, useCallback } from 'react';
import { cn } from '@/lib/utils/cn';

interface LazyComponentProps {
  loader: () => Promise<{ default: ComponentType<any> }>;
  fallback?: React.ReactNode;
  className?: string;
}

// Fallback de chargement optimisé
const DefaultFallback = ({ className }: { className?: string }) => (
  <div 
    className={cn(
      'flex items-center justify-center p-8 bg-gray-100 dark:bg-gray-800 rounded-lg',
      className
    )}
  >
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      <p className="text-sm text-gray-500 dark:text-gray-400">Chargement...</p>
    </div>
  </div>
);

export function LazyComponent({ 
  loader, 
  fallback = <DefaultFallback />, 
  className 
}: LazyComponentProps) {
  const LazyLoadedComponent = lazy(loader);

  return (
    <div className={className}>
      <Suspense fallback={fallback}>
        <LazyLoadedComponent />
      </Suspense>
    </div>
  );
}

// Hook pour lazy loading personnalisé
export function useLazyLoad<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>
) {
  const [Component, setComponent] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    if (Component) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const module = await importFn();
      setComponent(() => module.default);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load component'));
    } finally {
      setIsLoading(false);
    }
  }, [importFn, Component]);

  return { Component, isLoading, error, load };
}
