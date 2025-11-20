import { useEffect, useRef, useState } from 'react';
import io, { Socket } from 'socket.io-client';

const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

export const useVideoRoom = (roomId: string) => {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const remoteRef = useRef<HTMLVideoElement | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const instance = io(socketUrl);
    setSocket(instance);
    instance.emit('join-room', { roomId });
    return () => {
      instance.disconnect();
    };
  }, [roomId]);

  return { localRef, remoteRef, socket };
};

export default useVideoRoom;

