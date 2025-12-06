'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
  enabled?: boolean;
}

export function useIntersectionObserver<T extends Element = Element>({
  threshold = 0.1,
  root = null,
  rootMargin = '0px',
  triggerOnce = true,
  enabled = true,
}: UseIntersectionObserverOptions = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const targetRef = useRef<T>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const disconnect = useCallback(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
  }, []);

  const observe = useCallback(() => {
    if (!enabled || !targetRef.current) return;

    disconnect();

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        const isElementIntersecting = entry.isIntersecting;
        setIsIntersecting(isElementIntersecting);

        if (isElementIntersecting && triggerOnce) {
          setHasIntersected(true);
          disconnect();
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observerRef.current.observe(targetRef.current);
  }, [enabled, threshold, root, rootMargin, triggerOnce, disconnect]);

  useEffect(() => {
    observe();

    return () => {
      disconnect();
    };
  }, [observe, disconnect]);

  return {
    ref: targetRef,
    isIntersecting,
    hasIntersected,
  };
}

// Hook pour lazy loading d'images
export function useLazyImage(src: string, options?: UseIntersectionObserverOptions) {
  const [imageSrc, setImageSrc] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { ref, isIntersecting } = useIntersectionObserver(options);

  useEffect(() => {
    if (!isIntersecting || imageSrc) return;

    const img = new Image();
    
    img.onload = () => {
      setImageSrc(src);
      setIsLoading(false);
      setHasError(false);
    };
    
    img.onerror = () => {
      setImageSrc('');
      setIsLoading(false);
      setHasError(true);
    };
    
    img.src = src;
  }, [isIntersecting, src, imageSrc]);

  return {
    ref,
    src: imageSrc,
    isLoading,
    hasError,
  };
}
