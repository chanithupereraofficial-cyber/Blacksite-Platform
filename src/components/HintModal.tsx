import React from 'react';
import { HINTS } from '../game/puzzleData';
import { HelpCircle, X, AlertTriangle, CheckCircle2, Lock } from 'lucide-react';

interface HintModalProps {
  hintsUsed: number;
  score: number;
  onRequestHint: () => void;
  onClose: () => void;
}

export const HintModal: React.FC<HintModalProps> = ({
  hintsUsed,
  score,
  onRequestHint,
  onClose,
}) => {
  const canUnlockNext = hintsUsed < HINTS.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#0c121e] border border-cyan-500/40 rounded-xl flex flex-col overflow-hidden font-mono text-sm shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#080d16] border-b border-cyan-500/30">
          <div className="flex items-center space-x-2 text-cyan-400">
            <HelpCircle className="w-5 h-5" />
            <span className="font-bold tracking-wider text-sm uppercase">TACTICAL MISSION INTELLIGENCE ({hintsUsed}/3)</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hints List */}
        <div className="p-6 space-y-4 bg-[#090e18]">
          <div className="text-xs text-slate-400 flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Requesting hints consults tactical telemetry at a cost of -150 mission score.</span>
          </div>

          {HINTS.map((h, idx) => {
            const isUnlocked = idx < hintsUsed;

            return (
              <div
                key={h.id}
                className={`p-4 rounded-lg border transition-all ${
                  isUnlocked
                    ? 'bg-[#121c30] border-cyan-500/40 text-slate-200'
                    : 'bg-[#080d16]/70 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2 font-bold text-xs uppercase">
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-600" />
                    )}
                    <span className={isUnlocked ? 'text-cyan-300' : 'text-slate-500'}>
                      HINT 0{h.id}: {h.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-amber-500/80">-{h.cost} PTS</span>
                </div>

                <p className={`text-xs leading-relaxed ${isUnlocked ? 'text-slate-300' : 'text-slate-600 italic'}`}>
                  {isUnlocked ? h.text : 'Encrypted tactical telemetry. Request hint below to unlock.'}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#080d16] border-t border-cyan-500/30 flex items-center justify-between">
          <span className="text-xs text-slate-400">Current Score: <strong className="text-cyan-300">{score}</strong></span>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold"
            >
              CANCEL
            </button>
            <button
              disabled={!canUnlockNext}
              onClick={onRequestHint}
              className={`px-4 py-2 rounded text-xs font-bold tracking-wider transition-all ${
                canUnlockNext
                  ? 'bg-cyan-600 hover:bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              {canUnlockNext ? `UNLOCK HINT 0${hintsUsed + 1} (-150 PTS)` : 'ALL HINTS UNLOCKED'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
