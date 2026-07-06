'use client';

import React, { useState, useEffect } from 'react';
import { useRetroStore } from '@/store/retroStore';
import { RETRO_SECTIONS } from '@/types/retro';
import { AH_COLORS } from '@/config/brand';
import HorizontalJourneyMap from '@/components/HorizontalJourneyMap';
import OpeningSection from '@/components/sections/OpeningSection';
import LookingBackSection from '@/components/sections/LookingBackSectionNew';
import TeamValueSection from '@/components/sections/TeamValueSection';
import CollaborationMapSection from '@/components/sections/CollaborationMapSection';
import BreakSection from '@/components/sections/BreakSection';
import RhythmResetSection from '@/components/sections/RhythmResetSection';
import CommitmentsSection from '@/components/sections/CommitmentsSection';
import AccountabilitySection from '@/components/sections/AccountabilitySection';
import ClosingSection from '@/components/sections/ClosingSection';
import PremiumLobby from '@/components/PremiumLobby';
import ParticipantsBar from '@/components/ParticipantsBar';
import AgendaHome from '@/components/AgendaHome';
import NavigationButtons from '@/components/NavigationButtons';

export default function Home() {
  const {
    session,
    currentUserId,
    currentUserName,
    initSession,
    addParticipant,
    addOpeningResponse,
    addLookingBackReflection,
    addUsefulNote,
    addUnhelpfulNote,
    voteNote,
    setTeamPurpose,
    addCollaborationTopic,
    moveCollaborationTopic,
    removeCollaborationTopic,
    addRhythmActivity,
    voteRhythmActivity,
    removeRhythmActivity,
    addCommitmentIdea,
    voteCommitmentIdea,
    buildCommitment,
    rateCommitmentConfidence,
    removeCommitmentIdea,
    setCheckInDate,
    addClosingResponse,
    setCurrentSection
  } = useRetroStore();

  const [showLobby, setShowLobby] = useState(true);
  const [showAgenda, setShowAgenda] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  const handleJoin = (name: string, icebreaker: string, photo?: string) => {
    if (!session) {
      // First person creates the session as facilitator
      initSession(name);
      // Update the first participant with icebreaker and photo
      const updatedSession = useRetroStore.getState().session;
      if (updatedSession) {
        updatedSession.participants[0].icebreaker = icebreaker;
        if (photo) updatedSession.participants[0].photo = photo;
      }
    } else {
      // Others join as participants
      const participantId = addParticipant(name, icebreaker);
      // Update with photo
      const updatedSession = useRetroStore.getState().session;
      if (updatedSession && photo) {
        const participant = updatedSession.participants.find(p => p.id === participantId);
        if (participant) participant.photo = photo;
      }
    }
    setHasJoined(true);
  };

  const handleStartRetro = () => {
    setShowLobby(false);
    setShowAgenda(true);
  };

  const handleBeginRetro = () => {
    setShowAgenda(false);
  };

  if (showLobby || !session) {
    return (
      <PremiumLobby
        participants={session?.participants || []}
        onJoin={handleJoin}
        onStart={handleStartRetro}
        isFacilitator={hasJoined && session?.participants[0].id === currentUserId}
      />
    );
  }

  if (showAgenda) {
    return (
      <AgendaHome
        onContinue={handleBeginRetro}
        participantCount={session?.participants.length || 0}
      />
    );
  }

  const completedSections = RETRO_SECTIONS
    .slice(0, RETRO_SECTIONS.findIndex(s => s.id === session.currentSection))
    .map(s => s.id);

  const handleContinueSection = () => {
    const currentIndex = RETRO_SECTIONS.findIndex(s => s.id === session.currentSection);
    if (currentIndex < RETRO_SECTIONS.length - 1) {
      setCurrentSection(RETRO_SECTIONS[currentIndex + 1].id);
    }
  };

  const handleBackSection = () => {
    const currentIndex = RETRO_SECTIONS.findIndex(s => s.id === session.currentSection);
    if (currentIndex > 0) {
      setCurrentSection(RETRO_SECTIONS[currentIndex - 1].id);
    }
  };

  const currentSectionIndex = RETRO_SECTIONS.findIndex(s => s.id === session.currentSection);
  const isFirstSection = currentSectionIndex === 0;
  const isLastSection = currentSectionIndex === RETRO_SECTIONS.length - 1;

  return (
    <main className="min-h-screen" style={{ backgroundColor: AH_COLORS.background.secondary }}>
      {/* Participants Bar */}
      <ParticipantsBar
        participants={session.participants}
        accentColor={AH_COLORS.action.primary}
      />

      {/* Horizontal Journey Map */}
      <HorizontalJourneyMap
        currentSection={session.currentSection}
        completedSections={completedSections}
        onNavigate={setCurrentSection}
        facilitatorMode={currentUserId === session.participants[0].id}
      />

      {/* Navigation Buttons */}
      <NavigationButtons
        onBack={!isFirstSection ? handleBackSection : undefined}
        onNext={!isLastSection ? handleContinueSection : undefined}
        showBack={!isFirstSection}
        showNext={!isLastSection}
      />

      {/* Full Width Content */}
      <div className="w-full">
        <div>
            {session.currentSection === 'opening' && (
              <OpeningSection
                responses={session.data.opening.responses}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onSubmit={(response) => addOpeningResponse(currentUserId, currentUserName, response)}
                onContinue={() => {
                  const currentIndex = RETRO_SECTIONS.findIndex(s => s.id === session.currentSection);
                  if (currentIndex < RETRO_SECTIONS.length - 1) {
                    setCurrentSection(RETRO_SECTIONS[currentIndex + 1].id);
                  }
                }}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'individual-spaces' && (
              <LookingBackSection
                reflections={session.data.individualSpaces.reflections}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onSubmitReflection={addLookingBackReflection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'team-value' && (
              <TeamValueSection
                usefulNotes={session.data.teamValue.useful}
                unhelpfulNotes={session.data.teamValue.unhelpful}
                teamPurpose={session.data.teamValue.purpose}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onAddUsefulNote={(text) => addUsefulNote(currentUserId, currentUserName, text)}
                onAddUnhelpfulNote={(text) => addUnhelpfulNote(currentUserId, currentUserName, text)}
                onVoteNote={(noteId) => voteNote(noteId, currentUserId)}
                onSetTeamPurpose={setTeamPurpose}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'where-we-meet' && (
              <CollaborationMapSection
                topics={session.data.whereWeMeet.overlapAreas}
                currentUserId={currentUserId}
                onAddTopic={addCollaborationTopic}
                onMoveTopic={moveCollaborationTopic}
                onRemoveTopic={removeCollaborationTopic}
                onContinue={handleContinueSection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'synthesis' && (
              <div className="p-6">
                <p className="text-center text-lg">Synthesis Section - Coming Soon</p>
                <button onClick={handleContinueSection} className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg">
                  Continue
                </button>
              </div>
            )}

            {session.currentSection === 'break' && (
              <BreakSection
                onContinue={handleContinueSection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'collaboration-rhythm' && (
              <RhythmResetSection
                activities={session.data.collaborationRhythm.activities}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onAddActivity={addRhythmActivity}
                onVoteActivity={voteRhythmActivity}
                onRemoveActivity={removeRhythmActivity}
                onContinue={handleContinueSection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'commitments' && (
              <CommitmentsSection
                commitments={session.data.commitments.brainstorm}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onAddIdea={addCommitmentIdea}
                onVoteIdea={voteCommitmentIdea}
                onBuildCommitment={buildCommitment}
                onRateConfidence={rateCommitmentConfidence}
                onRemoveIdea={removeCommitmentIdea}
                onContinue={handleContinueSection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'accountability' && (
              <AccountabilitySection
                commitments={session.data.commitments.brainstorm.filter(c => c.phase === 'built')}
                checkInDate={session.data.accountability.checkInDate || null}
                onSetCheckInDate={setCheckInDate}
                onContinue={handleContinueSection}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}

            {session.currentSection === 'closing' && (
              <ClosingSection
                responses={session.data.closing.responses}
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                onSubmit={addClosingResponse}
                facilitatorMode={currentUserId === session.participants[0].id}
              />
            )}
        </div>
      </div>
    </main>
  );
}
