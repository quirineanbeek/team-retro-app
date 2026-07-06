'use client';

import React, { useState } from 'react';
import { AH_COLORS } from '@/config/brand';
import { Participant } from '@/types/retro';

interface SimpleLobbyProps {
  participants: Participant[];
  onJoin: (name: string, icebreaker: string, photo?: string) => void;
  onStart: () => void;
  isFacilitator: boolean;
}

export default function SimpleLobby({
  participants,
  onJoin,
  onStart,
  isFacilitator
}: SimpleLobbyProps) {
  const [step, setStep] = useState<'hero' | 'name' | 'icebreaker' | 'lobby'>('hero');
  const [name, setName] = useState('');
  const [icebreaker, setIcebreaker] = useState('');

  const handleSubmitName = () => {
    if (name.trim()) {
      setStep('icebreaker');
    }
  };

  const handleSubmitIcebreaker = () => {
    if (icebreaker.trim()) {
      onJoin(name, icebreaker);
      setStep('lobby');
    }
  };

  // Hero screen
  if (step === 'hero') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center" style={{ backgroundColor: '#f8fafb' }}>
        <h1 className="text-5xl font-bold mb-4" style={{ color: AH_COLORS.action.primary }}>
          Team Retrospective
        </h1>
        <p className="text-xl mb-8" style={{ color: AH_COLORS.foreground.secondary }}>
          Finding Our Overlap
        </p>
        <button
          onClick={() => setStep('name')}
          className="px-8 py-4 rounded-xl font-bold text-lg"
          style={{
            background: AH_COLORS.action.primary,
            color: 'white'
          }}
        >
          Join Session
        </button>
      </div>
    );
  }

  // Name input
  if (step === 'name') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8" style={{ backgroundColor: '#f8fafb' }}>
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: AH_COLORS.action.primary }}>
            What's your name?
          </h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmitName()}
            placeholder="Enter your name"
            className="w-full px-6 py-4 rounded-xl text-lg mb-4 border-2"
            style={{ borderColor: AH_COLORS.action.primary }}
            autoFocus
          />
          <button
            onClick={handleSubmitName}
            disabled={!name.trim()}
            className="w-full px-8 py-4 rounded-xl font-bold text-lg"
            style={{
              background: name.trim() ? AH_COLORS.action.primary : '#ccc',
              color: 'white'
            }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  // Icebreaker input
  if (step === 'icebreaker') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8" style={{ backgroundColor: '#f8fafb' }}>
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2 text-center" style={{ color: AH_COLORS.action.primary }}>
            Quick Icebreaker
          </h2>
          <p className="text-center mb-6" style={{ color: AH_COLORS.foreground.secondary }}>
            What's one thing you're looking forward to this week?
          </p>
          <textarea
            value={icebreaker}
            onChange={(e) => setIcebreaker(e.target.value)}
            placeholder="Type your answer..."
            className="w-full px-6 py-4 rounded-xl text-lg mb-4 border-2 h-32"
            style={{ borderColor: AH_COLORS.action.primary }}
            autoFocus
          />
          <button
            onClick={handleSubmitIcebreaker}
            disabled={!icebreaker.trim()}
            className="w-full px-8 py-4 rounded-xl font-bold text-lg"
            style={{
              background: icebreaker.trim() ? AH_COLORS.action.primary : '#ccc',
              color: 'white'
            }}
          >
            Join Lobby
          </button>
        </div>
      </div>
    );
  }

  // Lobby
  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#f8fafb' }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center" style={{ color: AH_COLORS.action.primary }}>
          Waiting Room
        </h2>

        <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
          <h3 className="text-xl font-bold mb-4" style={{ color: AH_COLORS.foreground.primary }}>
            Participants ({participants.length})
          </h3>
          <div className="space-y-3">
            {participants.map((p) => (
              <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl" style={{ backgroundColor: '#f8fafb' }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{ backgroundColor: AH_COLORS.action.primary, color: 'white' }}>
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="font-bold">{p.name}</div>
                  {p.icebreaker && (
                    <div className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                      {p.icebreaker}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {isFacilitator && participants.length >= 1 && (
          <button
            onClick={onStart}
            className="w-full px-8 py-4 rounded-xl font-bold text-lg"
            style={{
              background: AH_COLORS.action.primary,
              color: 'white'
            }}
          >
            Start Retrospective
          </button>
        )}

        {!isFacilitator && (
          <p className="text-center" style={{ color: AH_COLORS.foreground.secondary }}>
            Waiting for facilitator to start...
          </p>
        )}
      </div>
    </div>
  );
}
