'use client';

import { useAccount, useContractRead } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { formatDistanceToNow } from 'date-fns';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/config/contract';

export default function JourneyPage() {
  const { address, isConnected } = useAccount();

  const { data: sessionHistory } = useContractRead({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getSessionHistory',
    enabled: isConnected,
  });

  if (!isConnected) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Connect your wallet to view your run history</h1>
        <ConnectButton />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Run Journey</h1>
      
      <div className="grid gap-6">
        {sessionHistory ? (
          sessionHistory.nonces.map((nonce: string, index: number) => {
            const startTime = new Date(Number(sessionHistory.startTimestamps[index]) * 1000);
            const endTime = new Date(Number(sessionHistory.endTimestamps[index]) * 1000);
            const duration = endTime.getTime() - startTime.getTime();
            
            return (
              <div key={nonce} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold">
                      Run {sessionHistory.nonces.length - index}
                    </h2>
                    <p className="text-gray-600">
                      {formatDistanceToNow(startTime, { addSuffix: true })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-mono">
                      {Math.floor(duration / 3600000).toString().padStart(2, '0')}:
                      {Math.floor((duration % 3600000) / 60000).toString().padStart(2, '0')}:
                      {Math.floor((duration % 60000) / 1000).toString().padStart(2, '0')}
                    </p>
                    <p className="text-sm text-gray-600">Duration</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Start Location</p>
                    <p className="font-mono">
                      {sessionHistory.startLatitudes[index] / 1e6}°N,{' '}
                      {sessionHistory.startLongitudes[index] / 1e6}°E
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">End Location</p>
                    <p className="font-mono">
                      {sessionHistory.startLatitudes[index] / 1e6}°N,{' '}
                      {sessionHistory.startLongitudes[index] / 1e6}°E
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600">No run sessions found</p>
          </div>
        )}
      </div>
    </div>
  );
} 