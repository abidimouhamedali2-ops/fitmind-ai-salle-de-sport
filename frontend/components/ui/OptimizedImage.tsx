'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useCallback } from 'react';
import { cn } from '@/lib/utils/cn';

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
  fallbackSrc?: string;
  wrapperClassName?: string;
  lazy?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  fallbackSrc = '/images/placeholder.png',
  className,
  wrapperClassName,
  lazy = true,
  priority = false,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setHasError(true);
  }, []);

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      {/* Placeholder pendant le chargement */}
      {isLoading && (
        <div 
          className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse"
          aria-hidden="true"
        />
      )}
      
      {/* Image optimisée */}
      <Image
        src={hasError ? fallbackSrc : src}
        alt={alt}
        className={cn(
          'transition-opacity duration-300',
          isLoading ? 'opacity-0' : 'opacity-100',
          className
        )}
        onLoad={handleLoad}
        onError={handleError}
        loading={lazy && !priority ? 'lazy' : 'eager'}
        priority={priority}
        {...props}
      />
      
      {/* Badge de chargement pour debug */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs px-1 rounded-bl">
          {isLoading ? 'Loading...' : hasError ? 'Error' : 'Loaded'}
        </div>
      )}
    </div>
  );
}
