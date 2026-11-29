import React, { useState } from 'react';
import { Flag, X, Send, AlertCircle, CheckCircle } from 'lucide-react';

interface SubmitModalProps {
  onClose: () => void;
  onSubmit: (flag: string) => { success: boolean; message: string };
}

export const SubmitModal: React.FC<SubmitModalProps> = ({ onClose, onSubmit }) => {
  const [flagInput, setFlagInput] = useState('');
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!flagInput.trim()) return;

    const res = onSubmit(flagInput);
    setFeedback(res);
    if (res.success) {
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#0c121e] border border-cyan-500/40 rounded-xl flex flex-col overflow-hidden font-mono text-sm shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#080d16] border-b border-cyan-500/30">
          <div className="flex items-center space-x-2 text-cyan-400">
            <Flag className="w-5 h-5" />
            <span className="font-bold tracking-wider text-sm uppercase">FLAG TOKEN SUBMISSION</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-[#090e18]">
          <p className="text-xs text-slate-300 leading-relaxed">
            Enter the recovered final target token to verify objective completion and conclude Operation BLACKSITE.
          </p>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-cyan-400 uppercase">Target Flag Format: CTF&#123;...&#125;</label>
            <input
              type="text"
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              placeholder="CTF{bl4cks1te_...}"
              className="w-full px-4 py-3 bg-[#070b13] border border-cyan-500/40 focus:border-cyan-400 rounded text-slate-100 font-mono text-xs sm:text-sm outline-none"
              autoFocus
            />
          </div>

          {feedback && (
            <div className={`p-3 rounded-lg border text-xs flex items-center gap-2 ${
              feedback.success
                ? 'bg-emerald-950/70 border-emerald-500 text-emerald-300'
                : 'bg-red-950/70 border-red-500 text-red-300'
            }`}>
              {feedback.success ? (
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-semibold"
            >
              CANCEL
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-bold rounded text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/30"
            >
              <span>SUBMIT PROOF</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
