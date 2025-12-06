'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function GetStartedPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the start-free page
    router.replace('/start-free');
  }, [router]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-white text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
        <p>Redirection...</p>
      </div>
    </div>
  );
}
