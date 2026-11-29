import React from 'react';
import { MissionStats } from '../types/game';
import { AlertOctagon, RotateCcw, Clock, ShieldX } from 'lucide-react';

interface FailureScreenProps {
  stats: MissionStats | null;
  onRestart: () => void;
  onRetry?: () => void;
}

export const FailureScreen: React.FC<FailureScreenProps> = ({ stats, onRestart, onRetry }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md select-none font-mono text-slate-100">
      <div className="relative w-full max-w-lg bg-[#180a0e] border-2 border-red-500/80 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl cyber-glow-red">
        {/* Failure Icon */}
        <div className="p-4 rounded-full bg-red-950/80 border-2 border-red-500 mb-4 animate-pulse">
          <AlertOctagon className="w-10 h-10 text-red-400" />
        </div>

        {/* Title */}
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-red-400 tracking-widest uppercase mb-1">
          <ShieldX className="w-4 h-4" />
          <span>FACILITY LOCKDOWN TRIGGERED</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-wider text-slate-100 mb-2">
          TIME EXPIRED
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6 font-sans">
          The 20-minute operational window has closed. Data vault access terminated and security logs purged.
        </p>

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-3 gap-2.5 mb-8 text-left">
          <div className="p-3 rounded-lg bg-[#220e14] border border-red-500/20">
            <div className="text-[10px] text-slate-400 uppercase">TIME ELAPSED</div>
            <div className="text-sm sm:text-base font-bold text-red-400">20:00</div>
          </div>

          <div className="p-3 rounded-lg bg-[#220e14] border border-red-500/20">
            <div className="text-[10px] text-slate-400 uppercase">PUZZLES SOLVED</div>
            <div className="text-sm sm:text-base font-bold text-slate-200">
              {stats?.puzzlesCompleted || 0} / 5
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#220e14] border border-red-500/20">
            <div className="text-[10px] text-slate-400 uppercase">EVIDENCE FOUND</div>
            <div className="text-sm sm:text-base font-bold text-slate-200">
              {stats?.evidenceFound || 0}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <button
            onClick={onRetry || onRestart}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm tracking-wider transition-all shadow-lg shadow-red-600/40 hover:scale-105"
          >
            <RotateCcw className="w-4 h-4" />
            <span>PLAY AGAIN (START OUTSIDE)</span>
          </button>

          <button
            onClick={onRestart}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-5 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs tracking-wider transition-all border border-slate-700 hover:text-white"
          >
            <span>MISSION HUB</span>
          </button>
        </div>
      </div>
    </div>
  );
};
