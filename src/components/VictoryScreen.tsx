import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { MissionStats } from '../types/game';
import { Trophy, Clock, Award, ShieldCheck, RotateCcw, CheckCircle2 } from 'lucide-react';

interface VictoryScreenProps {
  stats: MissionStats | null;
  onRestart: () => void;
  onRetry?: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({ stats, onRestart, onRetry }) => {
  useEffect(() => {
    // Fire celebratory confetti bursts
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#00f0ff', '#38bdf8', '#eab308', '#ffffff'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md select-none font-mono text-slate-100">
      <div className="relative w-full max-w-xl bg-[#0c1222] border-2 border-cyan-400/80 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl cyber-glow-cyan">
        {/* Victory Icon */}
        <div className="p-4 rounded-full bg-cyan-950/80 border-2 border-cyan-400 mb-4 shadow-cyan-glow">
          <Trophy className="w-10 h-10 text-cyan-300" />
        </div>

        {/* Title */}
        <div className="inline-flex items-center space-x-2 text-xs font-bold text-cyan-400 tracking-widest uppercase mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>OPERATION SUCCESSFUL</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-wider text-slate-100 mb-2">
          MISSION COMPLETE
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6 font-sans">
          Air-gapped server vault penetrated. Target flag extracted and cryptographic integrity validated.
        </p>

        {/* Rating Badge */}
        <div className="px-4 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/50 text-amber-300 text-xs font-extrabold tracking-widest uppercase mb-6 flex items-center gap-1.5 shadow-gold-glow">
          <Award className="w-4 h-4" />
          <span>EVALUATION: {stats?.rank || 'GHOST OPERATIVE'}</span>
        </div>

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8 text-left">
          <div className="p-3 rounded-lg bg-[#111b2e] border border-cyan-500/20">
            <div className="text-[10px] text-slate-400 uppercase">TIME TAKEN</div>
            <div className="text-base font-bold text-cyan-300">
              {formatSeconds(stats?.elapsedSeconds || 0)}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#111b2e] border border-cyan-500/20">
            <div className="text-[10px] text-slate-400 uppercase">TIME SPARED</div>
            <div className="text-base font-bold text-emerald-400">
              {formatSeconds(stats?.remainingSeconds || 0)}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#111b2e] border border-cyan-500/20">
            <div className="text-[10px] text-slate-400 uppercase">HINTS USED</div>
            <div className="text-base font-bold text-amber-400">
              {stats?.hintsUsed || 0} / 3
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#111b2e] border border-cyan-500/20">
            <div className="text-[10px] text-slate-400 uppercase">FINAL SCORE</div>
            <div className="text-base font-bold text-cyan-400">
              {stats?.score || 0}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
          <button
            onClick={onRetry || onRestart}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-sm tracking-wider transition-all shadow-lg shadow-cyan-500/40 hover:scale-105"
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
