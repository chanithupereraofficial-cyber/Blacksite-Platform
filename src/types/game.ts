// BLACKSITE: 20 — Core Game Types

export type GameScreen = 
  | 'LANDING'
  | 'BRIEFING'
  | 'PLAYING'
  | 'VICTORY'
  | 'FAILURE';

export type AreaId = 
  | 'EXTERIOR'
  | 'LOBBY'
  | 'SERVICE'
  | 'SOC'
  | 'VAULT';

export interface EvidenceItem {
  id: string;
  title: string;
  source: string;
  category: 'PHYSICAL' | 'NETWORK' | 'CREDENTIAL' | 'SCADA' | 'CRYPTOGRAPHIC';
  timestamp: string;
  summary: string;
  data: string;
}

export interface PuzzleState {
  exteriorDoorUnlocked: boolean;
  lobbyDoorUnlocked: boolean;
  serviceDoorUnlocked: boolean;
  vaultDoorUnlocked: boolean;
  flagExtracted: boolean;
  flagSubmitted: boolean;
}

export interface TerminalContext {
  id: string;
  name: string;
  networkHost: string;
  systemType: string;
  ipAddress: string;
  securityLevel: string;
  welcomeBanner: string;
  availableFiles: Array<{ name: string; content: string; locked?: boolean }>;
}

export interface MissionStats {
  elapsedSeconds: number;
  remainingSeconds: number;
  score: number;
  hintsUsed: number;
  evidenceFound: number;
  puzzlesCompleted: number;
  rank: 'GHOST OPERATIVE' | 'SENIOR INFILTRATOR' | 'CYBER OPERATIVE' | 'FIELD AGENT';
}
