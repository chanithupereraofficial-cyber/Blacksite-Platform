import React, { useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGame } from './game/gameState';
import { Environment3D } from './game/Environment3D';
import { PlayerController } from './game/PlayerController';
import { HUD } from './components/HUD';
import { LandingPage } from './components/LandingPage';
import { BriefingModal } from './components/BriefingModal';
import { TerminalModal } from './components/TerminalModal';
import { KeypadModal } from './components/KeypadModal';
import { EvidencePanel } from './components/EvidencePanel';
import { HintModal } from './components/HintModal';
import { SubmitModal } from './components/SubmitModal';
import { VictoryScreen } from './components/VictoryScreen';
import { FailureScreen } from './components/FailureScreen';
import { sound } from './audio/soundEngine';

export const App: React.FC = () => {
  const {
    screen,
    remainingSeconds,
    score,
    hintsUsed,
    evidence,
    doors,
    activeTerminalId,
    setActiveTerminalId,
    isEvidencePanelOpen,
    setIsEvidencePanelOpen,
    isSubmitModalOpen,
    setIsSubmitModalOpen,
    isHintModalOpen,
    setIsHintModalOpen,
    currentObjective,
    stats,
    beginMissionBriefing,
    startActiveMission,
    addEvidence,
    unlockExteriorDoor,
    unlockServiceDoor,
    unlockSocDoor,
    unlockVaultDoor,
    requestHint,
    submitFlag,
    restartMission,
    retryMissionDirectly,
    missionResetKey,
  } = useGame();

  const [hoveredObject, setHoveredObject] = useState<string | null>(null);
  const [activeKeypad, setActiveKeypad] = useState<'exterior' | 'lobby' | null>(null);
  const [isMuted, setIsMuted] = useState(sound.getMuted());

  // Toggle sound
  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  // Handle interaction from player controller or click
  const handleInteract = useCallback((objectId: string) => {
    sound.playTerminalSuccess();

    if (objectId.startsWith('TERM-')) {
      setActiveTerminalId(objectId);
    } else if (objectId === 'DOOR-EXT-KEYPAD') {
      setActiveKeypad('exterior');
    } else if (objectId === 'DOOR-LOBBY-KEYPAD') {
      setActiveKeypad('lobby');
    }
  }, [setActiveTerminalId]);

  // Global keyboard shortcuts (Tab for evidence, H for hints, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'PLAYING') return;

      if (e.code === 'Tab') {
        e.preventDefault();
        setIsEvidencePanelOpen((prev) => !prev);
      } else if (e.code === 'KeyH' && !activeTerminalId && !activeKeypad && !isSubmitModalOpen) {
        setIsHintModalOpen((prev) => !prev);
      } else if (e.code === 'Escape') {
        setActiveTerminalId(null);
        setActiveKeypad(null);
        setIsEvidencePanelOpen(false);
        setIsHintModalOpen(false);
        setIsSubmitModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, activeTerminalId, activeKeypad, isSubmitModalOpen, setIsEvidencePanelOpen, setIsHintModalOpen, setActiveTerminalId, setIsSubmitModalOpen]);

  // Automatically close any open modals, terminals, or keypads when not in active play
  useEffect(() => {
    if (screen !== 'PLAYING') {
      setActiveTerminalId(null);
      setActiveKeypad(null);
      setIsEvidencePanelOpen(false);
      setIsHintModalOpen(false);
      setIsSubmitModalOpen(false);
    }
  }, [screen]);

  // Determine if a modal is open to freeze 3D player movement
  const isLockedUI = Boolean(
    screen !== 'PLAYING' ||
    activeTerminalId ||
    activeKeypad ||
    isEvidencePanelOpen ||
    isHintModalOpen ||
    isSubmitModalOpen
  );

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#080c14] select-none">
      {/* 3D WebGL Canvas Viewport */}
      <Canvas
        dpr={[1, 1.25]}
        shadows={false}
        camera={{ fov: 70, near: 0.1, far: 85, position: [0, 1.6, 12] }}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance', depth: true, stencil: false }}
        className="w-full h-full cursor-crosshair"
      >
        <color attach="background" args={['#0c1322']} />
        <fog attach="fog" args={['#0c1322', 25, 75]} />

        {/* 3D World Geometry */}
        <Environment3D
          doors={doors}
          onInteract={handleInteract}
          hoveredObject={hoveredObject}
        />

        {/* First-Person Controller */}
        <PlayerController
          screen={screen}
          doors={doors}
          onInteract={handleInteract}
          setHoveredObject={setHoveredObject}
          hoveredObject={hoveredObject}
          isLockedUI={isLockedUI}
          missionResetKey={missionResetKey}
        />
      </Canvas>

      {/* Public Landing Page */}
      {screen === 'LANDING' && (
        <LandingPage
          onBeginMission={beginMissionBriefing}
          onToggleSound={handleToggleSound}
          isMuted={isMuted}
        />
      )}

      {/* Mission Briefing Modal */}
      {screen === 'BRIEFING' && (
        <BriefingModal
          onStart={startActiveMission}
          onCancel={restartMission}
        />
      )}

      {/* Active Mission Tactical HUD */}
      {screen === 'PLAYING' && (
        <HUD
          remainingSeconds={remainingSeconds}
          score={score}
          hintsUsed={hintsUsed}
          evidenceCount={evidence.length}
          currentObjective={currentObjective}
          hoveredObject={hoveredObject}
          onOpenEvidence={() => setIsEvidencePanelOpen(true)}
          onOpenHints={() => setIsHintModalOpen(true)}
          onOpenSubmit={() => setIsSubmitModalOpen(true)}
          onInteract={handleInteract}
          onToggleSound={handleToggleSound}
          isMuted={isMuted}
          onRestart={restartMission}
        />
      )}

      {/* In-Game Terminal Modal */}
      {activeTerminalId && (
        <TerminalModal
          terminalId={activeTerminalId}
          onClose={() => setActiveTerminalId(null)}
          onAddEvidence={addEvidence}
          onUnlockDoor={(door) => {
            if (door === 'exterior') unlockExteriorDoor();
            if (door === 'service') unlockServiceDoor();
            if (door === 'soc') unlockSocDoor();
            if (door === 'vault') unlockVaultDoor();
          }}
          onSubmitFlag={submitFlag}
        />
      )}

      {/* Tactile Keypad Modal */}
      {activeKeypad && (
        <KeypadModal
          doorType={activeKeypad}
          onClose={() => setActiveKeypad(null)}
          onSuccess={() => {
            if (activeKeypad === 'exterior') unlockExteriorDoor();
            if (activeKeypad === 'lobby') unlockServiceDoor();
            setActiveKeypad(null);
          }}
        />
      )}

      {/* Evidence Panel (Tab) */}
      <EvidencePanel
        evidence={evidence}
        isOpen={isEvidencePanelOpen}
        onClose={() => setIsEvidencePanelOpen(false)}
      />

      {/* Hint Dialog (H) */}
      {isHintModalOpen && (
        <HintModal
          hintsUsed={hintsUsed}
          score={score}
          onRequestHint={requestHint}
          onClose={() => setIsHintModalOpen(false)}
        />
      )}

      {/* Flag Token Submission Dialog */}
      {isSubmitModalOpen && (
        <SubmitModal
          onClose={() => setIsSubmitModalOpen(false)}
          onSubmit={submitFlag}
        />
      )}

      {/* Victory Celebration Screen */}
      {screen === 'VICTORY' && (
        <VictoryScreen
          stats={stats}
          onRestart={restartMission}
          onRetry={retryMissionDirectly}
        />
      )}

      {/* Mission Failure Screen */}
      {screen === 'FAILURE' && (
        <FailureScreen
          stats={stats}
          onRestart={restartMission}
          onRetry={retryMissionDirectly}
        />
      )}
    </div>
  );
};

export default App;
