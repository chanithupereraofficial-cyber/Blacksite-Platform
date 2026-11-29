import React from 'react';
import { sound } from '../audio/soundEngine';
import { Shield, Play, Volume2, VolumeX, Terminal, Lock, Compass, Eye } from 'lucide-react';

interface LandingPageProps {
  onBeginMission: () => void;
  onToggleSound: () => void;
  isMuted: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onBeginMission,
  onToggleSound,
  isMuted,
}) => {
  return (
    <div className="fixed inset-0 z-40 flex flex-col justify-between p-6 sm:p-12 font-mono text-slate-100 select-none bg-gradient-to-b from-[#080c14]/90 via-[#080c14]/70 to-[#080c14]/95 backdrop-blur-sm">
      {/* Top Bar */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded bg-cyan-950/80 border border-cyan-500/50 shadow-cyan-glow">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
              PROJECT BLACKSITE
            </div>
            <div className="text-[10px] text-slate-400">
              CYBERSECURITY SIMULATION PROTOCOL
            </div>
          </div>
        </div>

        <button
          onClick={onToggleSound}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#0e1626]/80 hover:bg-[#152037] border border-slate-700/80 text-xs text-slate-300 transition-all"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          <span className="hidden sm:inline">{isMuted ? 'SOUND MUTED' : 'AUDIO ACTIVE'}</span>
        </button>
      </div>

      {/* Hero Center */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto my-auto py-8">
        {/* Classified Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-xs font-semibold tracking-widest uppercase mb-6 shadow-cyan-glow">
          <Terminal className="w-3.5 h-3.5" />
          <span>FIRST-PERSON IMMERSIVE CYBERSECURITY CTF</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-wider text-slate-100 mb-4 font-mono">
          BLACKSITE<span className="text-cyan-400 text-glow-cyan">: 20</span>
        </h1>

        {/* Public Tagline */}
        <p className="text-lg sm:text-xl text-slate-300 font-normal tracking-wide max-w-2xl mb-8 leading-relaxed font-sans">
          "A restricted facility. One objective. Twenty minutes. Find the path. Capture the flag."
        </p>

        {/* Primary CTA */}
        <button
          onClick={onBeginMission}
          className="group relative inline-flex items-center space-x-3 px-8 sm:px-10 py-4 sm:py-5 rounded-lg bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-black font-extrabold text-base sm:text-lg tracking-wider transition-all duration-300 shadow-2xl shadow-cyan-500/40 hover:scale-105 hover:shadow-cyan-400/60 font-mono"
        >
          <Play className="w-5 h-5 fill-current transition-transform group-hover:translate-x-1" />
          <span>BEGIN MISSION</span>
        </button>

        <p className="text-[11px] text-slate-400 mt-4 tracking-wider uppercase">
          Countdown strictly initiates upon player confirmation
        </p>
      </div>

      {/* Footer Controls & Integrity Notice */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <span className="text-slate-300 font-bold uppercase">DESKTOP CONTROLS:</span>
          <span>[W,A,S,D] Move</span>
          <span>•</span>
          <span>[Mouse] Look</span>
          <span>•</span>
          <span>[E] Interact</span>
          <span>•</span>
          <span>[Tab] Evidence</span>
          <span>•</span>
          <span>[H] Hints</span>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center space-x-1.5">
          <Lock className="w-3.5 h-3.5 text-cyan-500" />
          <span>100% Client-Side Simulation • No Real External Traffic</span>
        </div>
      </div>
    </div>
  );
};
