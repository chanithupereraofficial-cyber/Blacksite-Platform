import { useState, useEffect, useCallback, useRef } from 'react';
import { GameScreen, AreaId, EvidenceItem, MissionStats } from '../types/game';
import { FINAL_FLAG, HINTS } from './puzzleData';
import { sound } from '../audio/soundEngine';

const TOTAL_MISSION_SECONDS = 20 * 60; // 20 minutes = 1200 seconds

export interface GameState {
  screen: GameScreen;
  currentArea: AreaId;
  remainingSeconds: number;
  isTimerRunning: boolean;
  score: number;
  hintsUsed: number;
  evidence: EvidenceItem[];
  doors: {
    exterior: boolean;
    service: boolean;
    soc: boolean;
    vault: boolean;
  };
  activeTerminalId: string | null;
  isEvidencePanelOpen: boolean;
  isSubmitModalOpen: boolean;
  isHintModalOpen: boolean;
  isHelpModalOpen: boolean;
  isDevMode: boolean;
  currentObjective: string;
  flagExtracted: boolean;
  stats: MissionStats | null;
}

export function useGame() {
  const [screen, setScreen] = useState<GameScreen>('LANDING');
  const [currentArea, setCurrentArea] = useState<AreaId>('EXTERIOR');
  const [remainingSeconds, setRemainingSeconds] = useState<number>(TOTAL_MISSION_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [score, setScore] = useState<number>(2000);
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [evidence, setEvidence] = useState<EvidenceItem[]>([]);
  const [doors, setDoors] = useState({
    exterior: false,
    service: false,
    soc: false,
    vault: false,
  });
  const [activeTerminalId, setActiveTerminalId] = useState<string | null>(null);
  const [isEvidencePanelOpen, setIsEvidencePanelOpen] = useState<boolean>(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [isHintModalOpen, setIsHintModalOpen] = useState<boolean>(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  const [isDevMode, setIsDevMode] = useState<boolean>(false);
  const [currentObjective, setCurrentObjective] = useState<string>(
    'Investigate the exterior perimeter and locate facility access.'
  );
  const [flagExtracted, setFlagExtracted] = useState<boolean>(false);
  const [stats, setStats] = useState<MissionStats | null>(null);
  const [missionResetKey, setMissionResetKey] = useState<number>(0);

  const missionStartTimestamp = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);

  // Authoritative countdown timer calculation
  useEffect(() => {
    if (isTimerRunning && screen === 'PLAYING') {
      const updateTimer = () => {
        if (!missionStartTimestamp.current) return;
        const elapsed = Math.floor((Date.now() - missionStartTimestamp.current) / 1000);
        const left = Math.max(0, TOTAL_MISSION_SECONDS - elapsed);
        setRemainingSeconds(left);

        if (left <= 0) {
          // Time expired! Mission Failure
          setIsTimerRunning(false);
          setScreen('FAILURE');
          sound.playFailureAlarm();
          setStats({
            elapsedSeconds: TOTAL_MISSION_SECONDS,
            remainingSeconds: 0,
            score: Math.max(0, score - 500),
            hintsUsed,
            evidenceFound: evidence.length,
            puzzlesCompleted: (doors.exterior ? 1 : 0) + (doors.service ? 1 : 0) + (doors.soc ? 1 : 0) + (doors.vault ? 1 : 0),
            rank: 'FIELD AGENT'
          });
        }
      };

      const interval = window.setInterval(updateTimer, 500);
      timerIntervalRef.current = interval;
      return () => clearInterval(interval);
    }
  }, [isTimerRunning, screen, score, hintsUsed, evidence.length, doors]);

  // Start mission briefing
  const beginMissionBriefing = useCallback(() => {
    sound.startAmbient();
    setScreen('BRIEFING');
  }, []);

  // Launch active mission - starts countdown
  const startActiveMission = useCallback(() => {
    sound.startAmbient();
    missionStartTimestamp.current = Date.now();
    setIsTimerRunning(true);
    setScreen('PLAYING');
    sound.playTerminalSuccess();
    setMissionResetKey((k) => k + 1);
  }, []);

  // Add evidence to log
  const addEvidence = useCallback((item: EvidenceItem) => {
    setEvidence((prev) => {
      if (prev.some((e) => e.id === item.id)) return prev;
      sound.playDiscoveryChime();
      setScore((s) => s + 200);
      return [...prev, item];
    });
  }, []);

  // Unlock doors with sound feedback and objective advancement
  const unlockExteriorDoor = useCallback(() => {
    setDoors((prev) => {
      if (prev.exterior) return prev;
      sound.playDoorUnlock();
      setScore((s) => s + 300);
      setCurrentObjective('Infiltrate the casino interior and identify building subsystems.');
      return { ...prev, exterior: true };
    });
  }, []);

  const unlockServiceDoor = useCallback(() => {
    setDoors((prev) => {
      if (prev.service) return prev;
      sound.playDoorUnlock();
      setScore((s) => s + 350);
      setCurrentObjective('Investigate the restricted service area and trace industrial SCADA relays.');
      return { ...prev, service: true };
    });
  }, []);

  const unlockSocDoor = useCallback(() => {
    setDoors((prev) => {
      if (prev.soc) return prev;
      sound.playDoorUnlock();
      setScore((s) => s + 400);
      setCurrentObjective('Infiltrate the Security Operations Center and analyze vault airlock defenses.');
      return { ...prev, soc: true };
    });
  }, []);

  const unlockVaultDoor = useCallback(() => {
    setDoors((prev) => {
      if (prev.vault) return prev;
      sound.playDoorUnlock();
      setScore((s) => s + 500);
      setCurrentObjective('Access the core mainframe terminal inside the secure server vault.');
      return { ...prev, vault: true };
    });
  }, []);

  // Request a progressive hint
  const requestHint = useCallback(() => {
    if (hintsUsed >= HINTS.length) return;
    setHintsUsed((prev) => prev + 1);
    setScore((prev) => Math.max(0, prev - 150));
    sound.playTerminalSuccess();
  }, [hintsUsed]);

  // Validate and submit flag
  const submitFlag = useCallback((submittedFlag: string): { success: boolean; message: string } => {
    const cleanFlag = submittedFlag.trim();
    if (screen !== 'PLAYING') {
      return { success: false, message: 'Mission is not currently active.' };
    }

    if (cleanFlag === FINAL_FLAG) {
      // Victory!
      setIsTimerRunning(false);
      setScreen('VICTORY');
      sound.playVictoryFanfare();

      const elapsed = TOTAL_MISSION_SECONDS - remainingSeconds;
      const timeBonus = Math.floor(remainingSeconds * 2.5);
      const finalScore = score + 1000 + timeBonus;

      let rank: MissionStats['rank'] = 'FIELD AGENT';
      if (finalScore >= 3500 && hintsUsed === 0) {
        rank = 'GHOST OPERATIVE';
      } else if (finalScore >= 2800) {
        rank = 'SENIOR INFILTRATOR';
      } else if (finalScore >= 2000) {
        rank = 'CYBER OPERATIVE';
      }

      setStats({
        elapsedSeconds: elapsed,
        remainingSeconds,
        score: finalScore,
        hintsUsed,
        evidenceFound: evidence.length,
        puzzlesCompleted: 5,
        rank
      });

      return { success: true, message: 'FLAG ACCEPTED: OPERATION BLACKSITE SUCCESSFUL.' };
    } else {
      sound.playAccessDenied();
      setScore((prev) => Math.max(0, prev - 50));
      return { success: false, message: 'FLAG REJECTED: Cryptographic checksum mismatch. Try again.' };
    }
  }, [screen, remainingSeconds, score, hintsUsed, evidence.length]);

  // Full reset of entire game state
  const restartMission = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    sound.stopAmbient();
    setScreen('LANDING');
    setCurrentArea('EXTERIOR');
    setRemainingSeconds(TOTAL_MISSION_SECONDS);
    setIsTimerRunning(false);
    setScore(2000);
    setHintsUsed(0);
    setEvidence([]);
    setDoors({
      exterior: false,
      service: false,
      soc: false,
      vault: false,
    });
    setActiveTerminalId(null);
    setIsEvidencePanelOpen(false);
    setIsSubmitModalOpen(false);
    setIsHintModalOpen(false);
    setIsHelpModalOpen(false);
    setCurrentObjective('Investigate the exterior perimeter and locate facility access.');
    setFlagExtracted(false);
    setStats(null);
    missionStartTimestamp.current = null;
    setMissionResetKey((k) => k + 1);
  }, []);

  // Fully restarts game and immediately launches into active play from outside spawn
  const retryMissionDirectly = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    sound.startAmbient();
    missionStartTimestamp.current = Date.now();
    setRemainingSeconds(TOTAL_MISSION_SECONDS);
    setIsTimerRunning(true);
    setScore(2000);
    setHintsUsed(0);
    setEvidence([]);
    setDoors({
      exterior: false,
      service: false,
      soc: false,
      vault: false,
    });
    setActiveTerminalId(null);
    setIsEvidencePanelOpen(false);
    setIsSubmitModalOpen(false);
    setIsHintModalOpen(false);
    setIsHelpModalOpen(false);
    setCurrentObjective('Investigate the exterior perimeter and locate facility access.');
    setFlagExtracted(false);
    setStats(null);
    setCurrentArea('EXTERIOR');
    setMissionResetKey((k) => k + 1);
    setScreen('PLAYING');
    sound.playTerminalSuccess();
  }, []);

  return {
    screen,
    setScreen,
    currentArea,
    setCurrentArea,
    remainingSeconds,
    isTimerRunning,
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
    isHelpModalOpen,
    setIsHelpModalOpen,
    isDevMode,
    setIsDevMode,
    currentObjective,
    flagExtracted,
    setFlagExtracted,
    stats,
    missionResetKey,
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
  };
}
