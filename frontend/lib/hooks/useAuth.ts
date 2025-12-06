'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth(protectedRoute: boolean = false, redirectTo: string = '/login') {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem('access_token');
    if (accessToken) {
      setIsAuthenticated(true);
      if (!protectedRoute) {
        // If route should be hidden from authenticated users (like login/register), redirect to home/dashboard
        router.push('/dashboard');
      }
    } else {
      setIsAuthenticated(false);
      if (protectedRoute) {
        router.push(redirectTo);
      }
    }
    setIsLoading(false);
  }, [protectedRoute, redirectTo, router]);

  return { isAuthenticated, isLoading };
}
