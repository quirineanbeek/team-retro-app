'use client';

import React, { useState } from 'react';
import { Commitment } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Plus, ThumbsUp, Check, X, User, Calendar, AlertCircle } from 'lucide-react';

interface CommitmentsSectionProps {
  commitments: Commitment[];
  currentUserId: string;
  currentUserName: string;
  onAddIdea: (text: string) => void;
  onVoteIdea: (ideaId: string) => void;
  onBuildCommitment: (ideaId: string, owner: string, deadline: string, successCriteria: string) => void;
  onRateConfidence: (commitmentId: string, rating: number) => void;
  onRemoveIdea: (ideaId: string) => void;
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function CommitmentsSection({
  commitments,
  currentUserId,
  currentUserName,
  onAddIdea,
  onVoteIdea,
  onBuildCommitment,
  onRateConfidence,
  onRemoveIdea,
  onContinue,
  facilitatorMode = false
}: CommitmentsSectionProps) {
  const [phase, setPhase] = useState<'brainstorm' | 'voting' | 'building' | 'confidence'>('brainstorm');
  const [newIdea, setNewIdea] = useState('');
  const [buildingIdea, setBuildingIdea] = useState<string | null>(null);
  const [owner, setOwner] = useState('');
  const [deadline, setDeadline] = useState('');
  const [successCriteria, setSuccessCriteria] = useState('');

  const handleAddIdea = () => {
    if (newIdea.trim()) {
      onAddIdea(newIdea);
      setNewIdea('');
    }
  };

  const topIdeas = commitments
    .filter(c => c.phase === 'idea')
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  const builtCommitments = commitments.filter(c => c.phase === 'built');

  const handleBuildCommitment = () => {
    if (buildingIdea && owner && deadline && successCriteria) {
      onBuildCommitment(buildingIdea, owner, deadline, successCriteria);
      setBuildingIdea(null);
      setOwner('');
      setDeadline('');
      setSuccessCriteria('');
    }
  };

  const getConfidenceColor = (avgConfidence: number) => {
    if (avgConfidence >= 4) return AH_COLORS.feedback.success.default;
    if (avgConfidence >= 3) return AH_COLORS.feedback.warning.default;
    return AH_COLORS.feedback.error.default;
  };

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${AH_COLORS.action.primary}20` }}
            >
              <Target className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
            </div>
            <h2
              className="text-3xl font-bold"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              Commitments
            </h2>
          </div>
          <p
            className="text-lg"
            style={{ color: AH_COLORS.foreground.secondary }}
          >
            Commit to action. Turn insights into concrete commitments with owners and deadlines.
          </p>
        </motion.div>

        {/* Phase Indicator */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setPhase('brainstorm')}
            className="px-6 py-3 rounded-xl font-semibold transition-all"
            style={{
              backgroundColor: phase === 'brainstorm' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'brainstorm' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            1. Brainstorm
          </button>
          <button
            onClick={() => setPhase('voting')}
            disabled={commitments.filter(c => c.phase === 'idea').length === 0}
            className="px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50"
            style={{
              backgroundColor: phase === 'voting' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'voting' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            2. Vote (2 votes each)
          </button>
          <button
            onClick={() => setPhase('building')}
            disabled={topIdeas.length === 0}
            className="px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50"
            style={{
              backgroundColor: phase === 'building' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'building' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            3. Build Commitments
          </button>
          <button
            onClick={() => setPhase('confidence')}
            disabled={builtCommitments.length === 0}
            className="px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50"
            style={{
              backgroundColor: phase === 'confidence' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'confidence' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            4. Confidence Check
          </button>
        </div>

        {/* Brainstorm Phase */}
        {phase === 'brainstorm' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: AH_COLORS.action.primary }}
              >
                What should we commit to doing?
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Based on today's discussion, what actions would make the biggest difference?
              </p>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddIdea()}
                  placeholder="e.g., Create shared campaign calendar, Weekly Price-Promo sync, Standardize discount approval process..."
                  className="flex-1 p-4 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                />
                <button
                  onClick={handleAddIdea}
                  disabled={!newIdea.trim()}
                  className="px-6 py-4 rounded-xl font-semibold disabled:opacity-50"
                  style={{
                    backgroundColor: AH_COLORS.action.primary,
                    color: 'white'
                  }}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {commitments.filter(c => c.phase === 'idea').map((idea) => (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl flex items-center justify-between"
                  style={{
                    backgroundColor: 'white',
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                >
                  <span style={{ color: AH_COLORS.foreground.primary }}>{idea.text}</span>
                  {facilitatorMode && (
                    <button
                      onClick={() => onRemoveIdea(idea.id)}
                      className="ml-2 p-1 rounded-lg hover:bg-red-50"
                      style={{ color: AH_COLORS.action.destructive }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Voting Phase */}
        {phase === 'voting' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl mb-6" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: AH_COLORS.action.primary }}
              >
                Vote on top priorities
              </h3>
              <p
                className="text-sm"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Each person gets 2 votes. Use them on the commitments that matter most.
              </p>
            </div>

            <div className="space-y-3">
              {commitments
                .filter(c => c.phase === 'idea')
                .sort((a, b) => b.votes - a.votes)
                .map((idea) => {
                  const hasVoted = idea.votedBy.includes(currentUserId);
                  const userVoteCount = commitments
                    .filter(c => c.phase === 'idea' && c.votedBy.includes(currentUserId))
                    .length;

                  return (
                    <motion.div
                      key={idea.id}
                      className="p-4 rounded-xl flex items-center justify-between"
                      style={{
                        backgroundColor: 'white',
                        border: `2px solid ${AH_COLORS.border.default}`
                      }}
                    >
                      <span className="flex-1" style={{ color: AH_COLORS.foreground.primary }}>
                        {idea.text}
                      </span>
                      <button
                        onClick={() => onVoteIdea(idea.id)}
                        disabled={!hasVoted && userVoteCount >= 2}
                        className="ml-4 flex items-center gap-2 px-4 py-2 rounded-lg transition-all disabled:opacity-50"
                        style={{
                          backgroundColor: hasVoted ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
                          color: hasVoted ? 'white' : AH_COLORS.foreground.secondary
                        }}
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span className="font-bold">{idea.votes}</span>
                      </button>
                    </motion.div>
                  );
                })}
            </div>
          </motion.div>
        )}

        {/* Building Phase */}
        {phase === 'building' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl mb-6" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: AH_COLORS.action.primary }}
              >
                Turn top ideas into commitments
              </h3>
              <p
                className="text-sm"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Add owner, deadline, and success criteria to make commitments actionable.
              </p>
            </div>

            {/* Top Ideas to Build */}
            <div className="space-y-4">
              {topIdeas.map((idea) => {
                const isBuilding = buildingIdea === idea.id;
                return (
                  <div
                    key={idea.id}
                    className="p-6 rounded-xl"
                    style={{
                      backgroundColor: 'white',
                      border: `2px solid ${AH_COLORS.border.default}`
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="font-bold"
                            style={{ color: AH_COLORS.foreground.primary }}
                          >
                            {idea.text}
                          </span>
                          <span
                            className="px-2 py-1 rounded-lg text-xs font-medium"
                            style={{
                              backgroundColor: AH_COLORS.action.primarySubtle,
                              color: AH_COLORS.action.primary
                            }}
                          >
                            {idea.votes} votes
                          </span>
                        </div>
                      </div>
                      {!isBuilding && facilitatorMode && (
                        <button
                          onClick={() => setBuildingIdea(idea.id)}
                          className="px-4 py-2 rounded-lg font-semibold"
                          style={{
                            backgroundColor: AH_COLORS.action.primary,
                            color: 'white'
                          }}
                        >
                          Build Commitment
                        </button>
                      )}
                    </div>

                    {isBuilding && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-4 mt-4"
                      >
                        <div>
                          <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                            <User className="w-4 h-4" />
                            Owner
                          </label>
                          <input
                            type="text"
                            value={owner}
                            onChange={(e) => setOwner(e.target.value)}
                            placeholder="Who will own this?"
                            className="w-full p-3 rounded-lg"
                            style={{
                              backgroundColor: AH_COLORS.background.secondary,
                              border: `1px solid ${AH_COLORS.border.default}`,
                              color: AH_COLORS.foreground.primary
                            }}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                            <Calendar className="w-4 h-4" />
                            Deadline
                          </label>
                          <input
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            className="w-full p-3 rounded-lg"
                            style={{
                              backgroundColor: AH_COLORS.background.secondary,
                              border: `1px solid ${AH_COLORS.border.default}`,
                              color: AH_COLORS.foreground.primary
                            }}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-2 text-sm font-medium mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                            <Check className="w-4 h-4" />
                            Success Criteria
                          </label>
                          <textarea
                            value={successCriteria}
                            onChange={(e) => setSuccessCriteria(e.target.value)}
                            placeholder="How will we know this is done?"
                            rows={3}
                            className="w-full p-3 rounded-lg resize-none"
                            style={{
                              backgroundColor: AH_COLORS.background.secondary,
                              border: `1px solid ${AH_COLORS.border.default}`,
                              color: AH_COLORS.foreground.primary
                            }}
                          />
                        </div>

                        <div className="flex gap-3">
                          <button
                            onClick={handleBuildCommitment}
                            disabled={!owner || !deadline || !successCriteria}
                            className="flex-1 py-3 rounded-lg font-semibold disabled:opacity-50"
                            style={{
                              backgroundColor: AH_COLORS.action.primary,
                              color: 'white'
                            }}
                          >
                            Save Commitment
                          </button>
                          <button
                            onClick={() => {
                              setBuildingIdea(null);
                              setOwner('');
                              setDeadline('');
                              setSuccessCriteria('');
                            }}
                            className="px-6 py-3 rounded-lg font-semibold"
                            style={{
                              backgroundColor: AH_COLORS.background.tertiary,
                              color: AH_COLORS.foreground.primary
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Built Commitments */}
            {builtCommitments.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4" style={{ color: AH_COLORS.foreground.primary }}>
                  Built Commitments
                </h3>
                <div className="space-y-3">
                  {builtCommitments.map((commitment) => (
                    <div
                      key={commitment.id}
                      className="p-4 rounded-xl"
                      style={{
                        backgroundColor: AH_COLORS.feedback.success.subtle,
                        border: `2px solid ${AH_COLORS.feedback.success.default}`
                      }}
                    >
                      <div className="font-bold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                        {commitment.text}
                      </div>
                      <div className="text-sm space-y-1" style={{ color: AH_COLORS.foreground.secondary }}>
                        <div>Owner: {commitment.owner}</div>
                        <div>Deadline: {commitment.deadline}</div>
                        <div>Success: {commitment.successCriteria}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Confidence Phase */}
        {phase === 'confidence' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl mb-6" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: AH_COLORS.action.primary }}
              >
                Confidence check
              </h3>
              <p
                className="text-sm"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Rate your confidence (1-5) that we can deliver these commitments.
              </p>
            </div>

            <div className="space-y-4">
              {builtCommitments.map((commitment) => {
                const avgConfidence = commitment.confidenceRatings.length > 0
                  ? commitment.confidenceRatings.reduce((sum, r) => sum + r.rating, 0) / commitment.confidenceRatings.length
                  : 0;
                const userRating = commitment.confidenceRatings.find(r => r.userId === currentUserId);

                return (
                  <div
                    key={commitment.id}
                    className="p-6 rounded-xl"
                    style={{
                      backgroundColor: 'white',
                      border: `2px solid ${AH_COLORS.border.default}`
                    }}
                  >
                    <div className="font-bold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                      {commitment.text}
                    </div>
                    <div className="text-sm mb-4" style={{ color: AH_COLORS.foreground.secondary }}>
                      <div>Owner: {commitment.owner} | Deadline: {commitment.deadline}</div>
                    </div>

                    {!userRating ? (
                      <div>
                        <p className="text-sm mb-3" style={{ color: AH_COLORS.foreground.secondary }}>
                          Your confidence (1 = Low, 5 = High):
                        </p>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              onClick={() => onRateConfidence(commitment.id, rating)}
                              className="w-12 h-12 rounded-lg font-bold transition-all"
                              style={{
                                backgroundColor: AH_COLORS.background.tertiary,
                                color: AH_COLORS.foreground.primary,
                                border: `2px solid ${AH_COLORS.border.default}`
                              }}
                            >
                              {rating}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div
                        className="p-3 rounded-lg flex items-center justify-between"
                        style={{
                          backgroundColor: AH_COLORS.feedback.success.subtle,
                          border: `1px solid ${AH_COLORS.feedback.success.default}`
                        }}
                      >
                        <span className="text-sm" style={{ color: AH_COLORS.feedback.success.strong }}>
                          You rated: {userRating.rating}/5
                        </span>
                        {avgConfidence > 0 && (
                          <span
                            className="text-sm font-bold"
                            style={{ color: getConfidenceColor(avgConfidence) }}
                          >
                            Team avg: {avgConfidence.toFixed(1)}/5
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        {facilitatorMode && onContinue && phase === 'confidence' && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onContinue}
            className="w-full mt-6 py-4 rounded-xl font-bold"
            style={{
              backgroundColor: AH_COLORS.action.primary,
              color: 'white',
              boxShadow: `0 4px 20px ${AH_COLORS.action.primary}40`
            }}
          >
            Continue to Next Section →
          </motion.button>
        )}
      </div>
    </div>
  );
}
