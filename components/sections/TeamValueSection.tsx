'use client';

import React, { useState } from 'react';
import { StickyNote } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ThumbsUp, Sparkles } from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';
import ResponsesPanel from '@/components/ResponsesPanel';
import SummaryView from '@/components/SummaryView';

interface TeamValueSectionProps {
  usefulNotes: StickyNote[];
  unhelpfulNotes: StickyNote[];
  teamPurpose: string | undefined;
  currentUserId: string;
  currentUserName: string;
  onAddUsefulNote: (text: string) => void;
  onAddUnhelpfulNote: (text: string) => void;
  onVoteNote: (noteId: string) => void;
  onSetTeamPurpose: (purpose: string) => void;
  facilitatorMode?: boolean;
}

type Phase = 'brainstorm' | 'voting' | 'purpose' | 'summary';

export default function TeamValueSection({
  usefulNotes,
  unhelpfulNotes,
  teamPurpose,
  currentUserId,
  currentUserName,
  onAddUsefulNote,
  onAddUnhelpfulNote,
  onVoteNote,
  onSetTeamPurpose,
  facilitatorMode = false
}: TeamValueSectionProps) {
  const [phase, setPhase] = useState<Phase>('brainstorm');
  const [usefulInput, setUsefulInput] = useState('');
  const [unhelpfulInput, setUnhelpfulInput] = useState('');
  const [purposeInput, setPurposeInput] = useState(teamPurpose || '');
  const [showStepIndicator, setShowStepIndicator] = useState(true);

  const theme = {
    accent: AH_COLORS.action.primary,
    gradient: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)'
  };
  const totalNotes = usefulNotes.length + unhelpfulNotes.length;

  const steps = [
    { number: 1, label: 'Brainstorm', status: phase === 'brainstorm' ? 'current' : phase !== 'brainstorm' ? 'completed' : 'upcoming' },
    { number: 2, label: 'Voting', status: phase === 'voting' ? 'current' : phase === 'purpose' || phase === 'summary' ? 'completed' : 'upcoming' },
    { number: 3, label: 'Purpose', status: phase === 'purpose' ? 'current' : phase === 'summary' ? 'completed' : 'upcoming' },
    { number: 4, label: 'Summary', status: phase === 'summary' ? 'current' : 'upcoming' }
  ] as any;

  const handleAddUseful = () => {
    if (usefulInput.trim()) {
      onAddUsefulNote(usefulInput);
      setUsefulInput('');
    }
  };

  const handleAddUnhelpful = () => {
    if (unhelpfulInput.trim()) {
      onAddUnhelpfulNote(unhelpfulInput);
      setUnhelpfulInput('');
    }
  };

  const topUseful = [...usefulNotes].sort((a, b) => b.votes.length - a.votes.length).slice(0, 3);
  const topUnhelpful = [...unhelpfulNotes].sort((a, b) => b.votes.length - a.votes.length).slice(0, 3);

  // SUMMARY PHASE
  if (phase === 'summary') {
    const insights = [];
    if (topUseful.length > 0) insights.push(`Top value: "${topUseful[0].text}" (${topUseful[0].votes.length} votes)`);
    if (topUnhelpful.length > 0) insights.push(`Biggest pain: "${topUnhelpful[0].text}" (${topUnhelpful[0].votes.length} votes)`);
    if (teamPurpose) insights.push('Team purpose agreed upon');

    return (
      <div className="min-h-screen p-6" style={{ background: theme.gradient, marginTop: '200px' }}>
        <div className="max-w-7xl mx-auto mt-6">
          <div
            className="p-6 rounded-2xl mb-6"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            <StepIndicator steps={steps} accentColor={theme.accent} />
          </div>
        </div>
        <SummaryView
          title="Team Value"
          accentColor={theme.accent}
          responses={[{ useful: usefulNotes, unhelpful: unhelpfulNotes, purpose: teamPurpose }]}
          onEdit={() => setPhase('brainstorm')}
          onContinue={() => {/* Next section */}}
          highlightedInsights={insights}
          renderSummary={() => (
            <div className="space-y-6">
              <div>
                <h4 className="font-bold mb-3" style={{ color: theme.accent }}>
                  Team Purpose:
                </h4>
                <div className="p-4 rounded-xl" style={{ background: `${theme.accent}10`, border: `2px solid ${theme.accent}` }}>
                  <p className="text-lg font-medium" style={{ color: AH_COLORS.foreground.primary }}>
                    {teamPurpose || 'Not defined yet'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold mb-3" style={{ color: AH_COLORS.feedback.success.default }}>
                    ✅ What Makes Us Useful ({usefulNotes.length})
                  </h4>
                  <div className="space-y-2">
                    {usefulNotes.sort((a, b) => b.votes.length - a.votes.length).map(note => (
                      <div key={note.id} className="p-3 rounded-lg" style={{ background: AH_COLORS.feedback.success.subtle }}>
                        <p style={{ color: AH_COLORS.foreground.primary }}>{note.text}</p>
                        <p className="text-xs mt-1" style={{ color: AH_COLORS.foreground.secondary }}>
                          {note.votes.length} votes • by {note.participantName}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold mb-3" style={{ color: AH_COLORS.feedback.error.default }}>
                    ❌ What Makes Us Unhelpful ({unhelpfulNotes.length})
                  </h4>
                  <div className="space-y-2">
                    {unhelpfulNotes.sort((a, b) => b.votes.length - a.votes.length).map(note => (
                      <div key={note.id} className="p-3 rounded-lg" style={{ background: AH_COLORS.feedback.error.subtle }}>
                        <p style={{ color: AH_COLORS.foreground.primary }}>{note.text}</p>
                        <p className="text-xs mt-1" style={{ color: AH_COLORS.foreground.secondary }}>
                          {note.votes.length} votes • by {note.participantName}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        />
      </div>
    );
  }

  // PURPOSE PHASE
  if (phase === 'purpose') {
    return (
      <div className="min-h-screen p-6" style={{ background: theme.gradient, marginTop: '200px' }}>
        <div className="max-w-4xl mx-auto mt-6">
          <div
            className="p-6 rounded-2xl mb-6"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            <StepIndicator steps={steps} accentColor={theme.accent} />
          </div>
          <div className="p-8 rounded-2xl" style={{ ...GLASS_STYLES.cardDark }}>
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl mb-4"
              >
                ✨
              </motion.div>
              <h2 className="text-3xl font-bold mb-2 text-white drop-shadow-lg">
                Define Our Team Purpose
              </h2>
              <p className="text-white/80">
                Based on what we discussed, what is this team for?
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-semibold mb-3 text-white">
                  This team exists to help us _____, so that _____.
                </label>
                <textarea
                  value={purposeInput}
                  onChange={(e) => setPurposeInput(e.target.value)}
                  placeholder="E.g., This team exists to help price and promo product people align on priorities, improve how we work, and collaborate where our domains overlap, so that we create more coherent product impact instead of working as separate islands."
                  rows={4}
                  className="w-full p-4 rounded-xl resize-none text-lg"
                  style={{
                    background: 'rgba(255,255,255,0.95)',
                    color: AH_COLORS.foreground.primary,
                    border: '2px solid rgba(255,255,255,0.3)'
                  }}
                />
              </div>

              {facilitatorMode && (
                <button
                  onClick={() => {
                    if (purposeInput.trim()) {
                      onSetTeamPurpose(purposeInput);
                      setPhase('summary');
                    }
                  }}
                  disabled={!purposeInput.trim()}
                  className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-50"
                  style={{
                    background: theme.accent,
                    color: AH_COLORS.foreground.inverse
                  }}
                >
                  Save Purpose & View Summary
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // BRAINSTORM & VOTING PHASES
  return (
    <div className="min-h-screen p-6" style={{ background: theme.gradient, marginTop: '200px' }}>
      <div className="max-w-7xl mx-auto mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sticky Notes Board (Left 2 columns) */}
          <div className="lg:col-span-2">
            <div
              className="p-6 rounded-2xl mb-4"
              style={{ ...GLASS_STYLES.cardDark }}
            >
              <StepIndicator steps={steps} accentColor={theme.accent} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Useful Column */}
              <div
                className="p-6 rounded-2xl"
                style={{ ...GLASS_STYLES.cardDark }}
              >
                <h3 className="text-xl font-bold mb-4 text-white drop-shadow-lg flex items-center gap-2">
                  <span className="text-3xl">✅</span>
                  A Useful Team Helps Us...
                </h3>

                {phase === 'brainstorm' && (
                  <div className="mb-4">
                    <textarea
                      value={usefulInput}
                      onChange={(e) => setUsefulInput(e.target.value)}
                      placeholder="Add a sticky note..."
                      rows={2}
                      className="w-full p-3 rounded-xl resize-none mb-2"
                      style={{
                        background: 'rgba(255,255,255,0.9)',
                        color: AH_COLORS.foreground.primary,
                        border: '2px solid rgba(255,255,255,0.3)'
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleAddUseful();
                        }
                      }}
                    />
                    <button
                      onClick={handleAddUseful}
                      disabled={!usefulInput.trim()}
                      className="w-full py-2 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                      style={{
                        background: AH_COLORS.feedback.success.default,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      <Plus className="w-4 h-4" />
                      Add Note
                    </button>
                  </div>
                )}

                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  <AnimatePresence>
                    {usefulNotes.map((note, index) => (
                      <motion.div
                        key={note.id}
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 rounded-xl relative"
                        style={{
                          background: AH_COLORS.feedback.success.subtle,
                          border: `2px solid ${AH_COLORS.feedback.success.default}`
                        }}
                      >
                        <p className="pr-12" style={{ color: AH_COLORS.foreground.primary }}>
                          {note.text}
                        </p>
                        <p className="text-xs mt-2" style={{ color: AH_COLORS.foreground.secondary }}>
                          {note.participantName}
                        </p>

                        {phase === 'voting' && (
                          <button
                            onClick={() => onVoteNote(note.id)}
                            className="absolute top-3 right-3 px-3 py-1 rounded-full flex items-center gap-1 font-bold text-sm transition-transform hover:scale-110"
                            style={{
                              background: note.votes.includes(currentUserId)
                                ? AH_COLORS.feedback.success.default
                                : 'rgba(255,255,255,0.9)',
                              color: note.votes.includes(currentUserId)
                                ? AH_COLORS.foreground.inverse
                                : AH_COLORS.feedback.success.default
                            }}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            {note.votes.length}
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Unhelpful Column */}
              <div
                className="p-6 rounded-2xl"
                style={{ ...GLASS_STYLES.cardDark }}
              >
                <h3 className="text-xl font-bold mb-4 text-white drop-shadow-lg flex items-center gap-2">
                  <span className="text-3xl">❌</span>
                  An Unhelpful Team Becomes...
                </h3>

                {phase === 'brainstorm' && (
                  <div className="mb-4">
                    <textarea
                      value={unhelpfulInput}
                      onChange={(e) => setUnhelpfulInput(e.target.value)}
                      placeholder="Add a sticky note..."
                      rows={2}
                      className="w-full p-3 rounded-xl resize-none mb-2"
                      style={{
                        background: 'rgba(255,255,255,0.9)',
                        color: AH_COLORS.foreground.primary,
                        border: '2px solid rgba(255,255,255,0.3)'
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleAddUnhelpful();
                        }
                      }}
                    />
                    <button
                      onClick={handleAddUnhelpful}
                      disabled={!unhelpfulInput.trim()}
                      className="w-full py-2 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                      style={{
                        background: AH_COLORS.feedback.error.default,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      <Plus className="w-4 h-4" />
                      Add Note
                    </button>
                  </div>
                )}

                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  <AnimatePresence>
                    {unhelpfulNotes.map((note, index) => (
                      <motion.div
                        key={note.id}
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 rounded-xl relative"
                        style={{
                          background: AH_COLORS.feedback.error.subtle,
                          border: `2px solid ${AH_COLORS.feedback.error.default}`
                        }}
                      >
                        <p className="pr-12" style={{ color: AH_COLORS.foreground.primary }}>
                          {note.text}
                        </p>
                        <p className="text-xs mt-2" style={{ color: AH_COLORS.foreground.secondary }}>
                          {note.participantName}
                        </p>

                        {phase === 'voting' && (
                          <button
                            onClick={() => onVoteNote(note.id)}
                            className="absolute top-3 right-3 px-3 py-1 rounded-full flex items-center gap-1 font-bold text-sm transition-transform hover:scale-110"
                            style={{
                              background: note.votes.includes(currentUserId)
                                ? AH_COLORS.feedback.error.default
                                : 'rgba(255,255,255,0.9)',
                              color: note.votes.includes(currentUserId)
                                ? AH_COLORS.foreground.inverse
                                : AH_COLORS.feedback.error.default
                            }}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            {note.votes.length}
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Info Panel (Right column) */}
          <div className="lg:col-span-1">
            <div
              className="p-6 rounded-2xl"
              style={{ ...GLASS_STYLES.card }}
            >
              <h3 className="font-bold text-lg mb-4" style={{ color: AH_COLORS.foreground.primary }}>
                {phase === 'brainstorm' ? '💡 Brainstorm Mode' : '👍 Voting Mode'}
              </h3>

              {phase === 'brainstorm' ? (
                <div className="space-y-4">
                  <p style={{ color: AH_COLORS.foreground.secondary }}>
                    Add sticky notes to both columns. Everyone can contribute!
                  </p>
                  <div className="p-4 rounded-xl" style={{ background: `${theme.accent}10` }}>
                    <p className="font-semibold mb-2" style={{ color: theme.accent }}>
                      Total Notes: {totalNotes}
                    </p>
                    <p className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                      ✅ Useful: {usefulNotes.length} | ❌ Unhelpful: {unhelpfulNotes.length}
                    </p>
                  </div>

                  {facilitatorMode && totalNotes > 0 && (
                    <button
                      onClick={() => setPhase('voting')}
                      className="w-full py-3 rounded-xl font-bold"
                      style={{
                        background: theme.accent,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      Start Voting Phase →
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p style={{ color: AH_COLORS.foreground.secondary }}>
                    Vote on the notes that resonate with you!
                  </p>

                  <div className="space-y-3">
                    <div>
                      <p className="font-semibold mb-2" style={{ color: AH_COLORS.feedback.success.default }}>
                        Top Useful:
                      </p>
                      {topUseful.map((note, i) => (
                        <div key={note.id} className="text-sm mb-1" style={{ color: AH_COLORS.foreground.secondary }}>
                          {i + 1}. {note.votes.length} votes
                        </div>
                      ))}
                    </div>

                    <div>
                      <p className="font-semibold mb-2" style={{ color: AH_COLORS.feedback.error.default }}>
                        Top Unhelpful:
                      </p>
                      {topUnhelpful.map((note, i) => (
                        <div key={note.id} className="text-sm mb-1" style={{ color: AH_COLORS.foreground.secondary }}>
                          {i + 1}. {note.votes.length} votes
                        </div>
                      ))}
                    </div>
                  </div>

                  {facilitatorMode && (
                    <button
                      onClick={() => setPhase('purpose')}
                      className="w-full py-3 rounded-xl font-bold mt-4"
                      style={{
                        background: theme.accent,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      Define Team Purpose →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
