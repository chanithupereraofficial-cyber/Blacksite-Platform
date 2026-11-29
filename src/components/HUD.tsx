import React from 'react';
import { sound } from '../audio/soundEngine';
import {
  Clock,
  Shield,
  FileText,
  HelpCircle,
  Volume2,
  VolumeX,
  Flag,
  Crosshair,
  Terminal as TerminalIcon,
  Wrench,
  Key,
  Compass,
  RotateCcw,
} from 'lucide-react';

interface HUDProps {
  remainingSeconds: number;
  score: number;
  hintsUsed: number;
  evidenceCount: number;
  currentObjective: string;
  hoveredObject: string | null;
  onOpenEvidence: () => void;
  onOpenHints: () => void;
  onOpenSubmit: () => void;
  onInteract: (obj: string) => void;
  onToggleSound: () => void;
  isMuted: boolean;
  onRestart: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  remainingSeconds,
  score,
  hintsUsed,
  evidenceCount,
  currentObjective,
  hoveredObject,
  onOpenEvidence,
  onOpenHints,
  onOpenSubmit,
  onInteract,
  onToggleSound,
  isMuted,
  onRestart,
}) => {
  // Format remaining seconds into MM:SS
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const isTimeCritical = remainingSeconds < 180; // under 3 minutes

  // Object prompt name lookup
  const getPromptLabel = (objId: string | null) => {
    switch (objId) {
      case 'TERM-EXT-JUNCTION': return 'Inspect Auxiliary Power RTU [ELEC-AUX-01]';
      case 'DOOR-EXT-KEYPAD': return 'Enter Entrance Keypad PIN';
      case 'TERM-LOBBY-RECEPTION': return 'Access Concierge Terminal [LOBBY-DESK-01]';
      case 'TERM-LOBBY-AQUARIUM': return 'Inspect HydraAqua IoT Controller';
      case 'DOOR-LOBBY-KEYPAD': return 'Enter Staff Service Keypad Code';
      case 'TERM-SERVICE-WORKBENCH': return 'Access SCADA Industrial Workbench';
      case 'TERM-SOC-CONSOLE': return 'Access SOC Security Master Console';
      case 'TERM-VAULT-MAINFRAME': return 'Access Core Mainframe Data Terminal';
      case 'TERM-TELLER-01': return 'Access Floor Teller Machine #01 [NEON DREAMS]';
      case 'TERM-TELLER-02': return 'Access Floor Teller Machine #02 [GOLDEN DRAGON]';
      case 'TERM-TELLER-03': return 'Access Floor Teller Machine #03 [SAPPHIRE VEGAS]';
      case 'TERM-TELLER-04': return 'Access Floor Teller Machine #04 [ROYAL AMETHYST]';
      case 'TERM-TELLER-05': return 'Access Floor Teller Machine #05 [FLAMING CHERRY]';
      case 'TERM-TELLER-06': return 'Access Floor Teller Machine #06 [EMERALD OASIS]';
      case 'CCTV-EXTERIOR': return 'Inspect CAM-01 [EXTERIOR] Live Feed';
      case 'CCTV-LOBBY': return 'Inspect CAM-02 [CASINO LOBBY] Live Feed';
      case 'CCTV-SERVICE': return 'Inspect CAM-03 [SERVICE CORRIDOR] Live Feed';
      case 'CCTV-VAULT': return 'Inspect CAM-04 [SERVER VAULT] Live Feed';
      default: return 'Interact';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-30 font-mono flex flex-col justify-between p-3 sm:p-5">
      {/* =========================================================================
          TOP BAR: TIMER, OBJECTIVE, STATS & ACTIONS
      ========================================================================= */}
      <div className="flex flex-wrap items-start justify-between gap-3 w-full">
        {/* Left: Tactical Mission Status & Dynamic Objective */}
        <div className="flex flex-col space-y-1.5 max-w-md pointer-events-auto">
          <div className="flex items-center space-x-2.5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              BLACKSITE: 20 // ACTIVE INFILTRATION
            </span>
          </div>

          <div className="cyber-panel px-3.5 py-2 rounded border border-cyan-500/30 text-xs text-slate-200 shadow-lg">
            <div className="text-[10px] text-cyan-500 font-bold uppercase tracking-wider mb-0.5">CURRENT OBJECTIVE</div>
            <div className="leading-snug">{currentObjective}</div>
          </div>
        </div>

        {/* Center: Authoritative 20-Minute Countdown Timer */}
        <div className="pointer-events-auto flex flex-col items-center">
          <div
            className={`cyber-panel px-6 py-2 rounded-lg border flex items-center space-x-3 shadow-2xl transition-all ${
              isTimeCritical
                ? 'border-red-500/80 bg-red-950/40 text-red-400 cyber-glow-red animate-pulse'
                : 'border-cyan-500/40 bg-[#0a101d]/90 text-cyan-300 cyber-glow-cyan'
            }`}
          >
            <Clock className={`w-5 h-5 ${isTimeCritical ? 'text-red-400 animate-spin' : 'text-cyan-400'}`} />
            <div className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-wider font-mono">
                {timeFormatted}
              </span>
              <span className="text-[9px] tracking-widest uppercase opacity-75 font-semibold">
                MISSION COUNTDOWN
              </span>
            </div>
          </div>
        </div>

        {/* Right: Quick Action Controls (Evidence, Hints, Flag, Sound) */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          {/* Score Display */}
          <div className="hidden sm:flex flex-col items-end px-3 py-1.5 rounded bg-[#0c1322]/80 border border-slate-700/80 text-xs">
            <span className="text-[9px] text-slate-400">SCORE</span>
            <span className="font-bold text-cyan-300">{score}</span>
          </div>

          {/* Evidence Ledger Button */}
          <button
            onClick={onOpenEvidence}
            className="flex items-center space-x-1.5 px-3 py-2 rounded bg-[#0d1627]/90 hover:bg-cyan-950/80 border border-cyan-500/40 text-xs text-slate-200 transition-all hover:scale-105 active:scale-95 shadow-md"
            title="Open Evidence Ledger (TAB)"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline">EVIDENCE</span>
            <span className="px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-[10px] font-bold">
              {evidenceCount}
            </span>
            <span className="text-[9px] text-slate-500 hidden lg:inline">[TAB]</span>
          </button>

          {/* Hint Button */}
          <button
            onClick={onOpenHints}
            className="flex items-center space-x-1.5 px-3 py-2 rounded bg-[#0d1627]/90 hover:bg-amber-950/80 border border-amber-500/40 text-xs text-slate-200 transition-all hover:scale-105 active:scale-95 shadow-md"
            title="Tactical Hints (H)"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">HINTS</span>
            <span className="text-[10px] text-amber-300 font-bold">{3 - hintsUsed}/3</span>
            <span className="text-[9px] text-slate-500 hidden lg:inline">[H]</span>
          </button>

          {/* Flag Submission Modal Button */}
          <button
            onClick={onOpenSubmit}
            className="flex items-center space-x-1 px-3 py-2 rounded bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-400/60 text-xs text-cyan-300 font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20"
            title="Submit Flag Token"
          >
            <Flag className="w-3.5 h-3.5 text-cyan-300" />
            <span className="hidden sm:inline">SUBMIT</span>
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={onToggleSound}
            className="p-2 rounded bg-[#0d1627]/90 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-all"
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Full Mission Restart Button (Resets to Outside Casino) */}
          <button
            onClick={onRestart}
            className="flex items-center space-x-1 px-2.5 py-2 rounded bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 text-xs text-red-300 transition-all hover:scale-105 active:scale-95 shadow-md"
            title="Restart Mission from Beginning (Outside)"
          >
            <RotateCcw className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden md:inline">RESTART</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          CENTER RETICLE & DYNAMIC INTERACTION PROMPT
      ========================================================================= */}
      <div className="flex flex-col items-center justify-center self-center pointer-events-none">
        {/* Tactical Crosshair Reticle */}
        <div className="relative flex items-center justify-center">
          <div
            className={`w-3 h-3 rounded-full border transition-all duration-200 ${
              hoveredObject
                ? 'scale-150 border-cyan-400 bg-cyan-400/40 shadow-cyan-glow'
                : 'border-slate-400/60 bg-transparent'
            }`}
          />
        </div>

        {/* Dynamic Interaction Prompt */}
        {hoveredObject && (
          <div className="mt-4 pointer-events-auto">
            <button
              onClick={() => onInteract(hoveredObject)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#0c1424]/90 border border-cyan-400 text-cyan-300 font-mono text-xs sm:text-sm font-bold shadow-cyan-glow hover:bg-cyan-950/90 hover:scale-105 transition-all"
            >
              <span className="px-1.5 py-0.5 rounded bg-cyan-500 text-black text-[11px] font-black">
                [E]
              </span>
              <span>{getPromptLabel(hoveredObject)}</span>
            </button>
          </div>
        )}
      </div>

      {/* =========================================================================
          BOTTOM BAR: NAVIGATION HINTS & DEV TESTING TOOL
      ========================================================================= */}
      <div className="flex flex-wrap items-end justify-between gap-2 w-full text-[11px] text-slate-400">
        {/* Controls legend */}
        <div className="flex items-center space-x-3 bg-[#080d16]/70 px-3 py-1.5 rounded border border-slate-800/80">
          <span>[W,A,S,D] Navigate</span>
          <span>•</span>
          <span>[Mouse] Look Around</span>
          <span>•</span>
          <span>[E] / Click Interact</span>
          <span>•</span>
          <span>[ESC] Release Cursor</span>
        </div>
      </div>
    </div>
  );
};
