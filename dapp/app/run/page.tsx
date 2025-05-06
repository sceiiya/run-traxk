'use client';

import { useState, useEffect } from 'react';
import { useAccount, useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import dynamic from 'next/dynamic';
import { formatDistanceToNow } from 'date-fns';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/config/contract';

// Dynamically import the map component to avoid SSR issues
const Map = dynamic(() => import('@/components/Map'), { ssr: false });

export default function RunPage() {
  const { address, isConnected } = useAccount();
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  const { data: activeSession } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getActiveSession',
    enabled: isConnected,
  });

  const { write: startSession } = useContractWrite({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'startSession',
  });

  const { write: endSession } = useContractWrite({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'endSession',
  });

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.watchPosition(
        (position) => {
          setPosition({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  const handleStartSession = async () => {
    if (!position) return;
    
    try {
      await startSession({
        args: [Math.round(position.lat * 1e6), Math.round(position.lng * 1e6)],
      });
      setIsRunning(true);
      const interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
      setTimerInterval(interval);
    } catch (error) {
      console.error('Error starting session:', error);
    }
  };

  const handleEndSession = async () => {
    try {
      await endSession();
      setIsRunning(false);
      if (timerInterval) {
        clearInterval(timerInterval);
      }
      setTimer(0);
    } catch (error) {
      console.error('Error ending session:', error);
    }
  };

  if (!isConnected) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Connect your wallet to start tracking your runs</h1>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Run Session</h1>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl font-mono mb-4">
              {Math.floor(timer / 3600).toString().padStart(2, '0')}:
              {Math.floor((timer % 3600) / 60).toString().padStart(2, '0')}:
              {(timer % 60).toString().padStart(2, '0')}
            </div>
            <div className="space-y-4">
              {!isRunning ? (
                <button
                  onClick={handleStartSession}
                  className="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors"
                >
                  Start Run
                </button>
              ) : (
                <button
                  onClick={handleEndSession}
                  className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors"
                >
                  End Run
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="h-[400px] rounded-lg overflow-hidden">
          {position && <Map position={position} />}
        </div>
      </div>
    </div>
  );
} 