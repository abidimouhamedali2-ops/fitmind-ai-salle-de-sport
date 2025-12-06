import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000';

interface UseWebSocketReturn {
  socket: Socket | null;
  isConnected: boolean;
  error: Error | null;
}

/**
 * Hook pour gérer la connexion WebSocket
 * Gère la connexion, reconnexion automatique et authentification
 */
export function useWebSocket(): UseWebSocketReturn {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Temporarily disable WebSocket to avoid errors in development
    // Re-enable when backend runs with Daphne (WebSocket support)
    setError(new Error('WebSocket désactivé en développement'));
    setIsConnected(false);
    return;
  }, []);

  return {
    socket,
    isConnected,
    error,
  };
}

