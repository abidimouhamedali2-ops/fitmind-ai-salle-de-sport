'use client';

import { useEffect } from 'react';

// Monitoring des performances côté client
export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Map<string, number[]> = new Map();
  private observers: PerformanceObserver[] = [];

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  // Mesurer le temps d'exécution d'une fonction
  static measureTime<T>(name: string, fn: () => T): T {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    this.getInstance().recordMetric(name, end - start);
    return result;
  }

  // Mesurer le temps d'exécution d'une fonction async
  static async measureTimeAsync<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    
    this.getInstance().recordMetric(name, end - start);
    return result;
  }

  // Enregistrer une métrique personnalisée
  recordMetric(name: string, value: number): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(value);
  }

  // Obtenir les statistiques d'une métrique
  getMetricStats(name: string): { avg: number; min: number; max: number; count: number } | null {
    const values = this.metrics.get(name);
    if (!values || values.length === 0) return null;

    return {
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      min: Math.min(...values),
      max: Math.max(...values),
      count: values.length,
    };
  }

  // Observer les métriques de navigation
  observeNavigationTiming(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming;
            
            // Enregistrer les métriques importantes
            this.recordMetric('dom-content-loaded', navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart);
            this.recordMetric('load-complete', navEntry.loadEventEnd - navEntry.loadEventStart);
            this.recordMetric('first-paint', navEntry.loadEventEnd - navEntry.fetchStart);
            this.recordMetric('time-to-interactive', navEntry.domInteractive - navEntry.fetchStart);
          }
        }
      });

      observer.observe({ entryTypes: ['navigation'] });
      this.observers.push(observer);
    } catch (error) {
      console.warn('Navigation timing observation failed:', error);
    }
  }

  // Observer les métriques de peinture
  observePaintTiming(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'paint') {
            this.recordMetric(entry.name, entry.startTime);
          }
        }
      });

      observer.observe({ entryTypes: ['paint'] });
      this.observers.push(observer);
    } catch (error) {
      console.warn('Paint timing observation failed:', error);
    }
  }

  // Observer les métriques de Largest Contentful Paint (LCP)
  observeLCP(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lcpEntry = entries[entries.length - 1];
        this.recordMetric('lcp', lcpEntry.startTime);
      });

      observer.observe({ entryTypes: ['largest-contentful-paint'] });
      this.observers.push(observer);
    } catch (error) {
      console.warn('LCP observation failed:', error);
    }
  }

  // Observer les métriques de Cumulative Layout Shift (CLS)
  observeCLS(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    try {
      let clsValue = 0;
      
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
        this.recordMetric('cls', clsValue);
      });

      observer.observe({ entryTypes: ['layout-shift'] });
      this.observers.push(observer);
    } catch (error) {
      console.warn('CLS observation failed:', error);
    }
  }

  // Démarrer tous les observateurs
  startObserving(): void {
    this.observeNavigationTiming();
    this.observePaintTiming();
    this.observeLCP();
    this.observeCLS();
  }

  // Arrêter tous les observateurs
  stopObserving(): void {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
  }

  // Obtenir un rapport de performance
  getPerformanceReport(): Record<string, any> {
    const report: Record<string, any> = {};
    
    for (const [name, values] of this.metrics.entries()) {
      report[name] = this.getMetricStats(name);
    }
    
    return report;
  }

  // Logger le rapport en développement
  logReport(): void {
    if (process.env.NODE_ENV === 'development') {
      console.table(this.getPerformanceReport());
    }
  }
}

// Hook React pour monitoring
export function usePerformanceMonitor() {
  const monitor = PerformanceMonitor.getInstance();

  useEffect(() => {
    monitor.startObserving();
    
    return () => {
      monitor.stopObserving();
    };
  }, [monitor]);

  return {
    measureTime: PerformanceMonitor.measureTime,
    measureTimeAsync: PerformanceMonitor.measureTimeAsync,
    getReport: () => monitor.getPerformanceReport(),
    logReport: () => monitor.logReport(),
  };
}
