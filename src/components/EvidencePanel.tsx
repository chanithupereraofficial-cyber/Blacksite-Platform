import React from 'react';
import { EvidenceItem } from '../types/game';
import { FileText, X, ShieldAlert, Cpu, Network, Key, Database } from 'lucide-react';

interface EvidencePanelProps {
  evidence: EvidenceItem[];
  isOpen: boolean;
  onClose: () => void;
}

export const EvidencePanel: React.FC<EvidencePanelProps> = ({
  evidence,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const getCategoryIcon = (category: EvidenceItem['category']) => {
    switch (category) {
      case 'NETWORK': return <Network className="w-4 h-4 text-cyan-400" />;
      case 'CREDENTIAL': return <Key className="w-4 h-4 text-amber-400" />;
      case 'SCADA': return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 'CRYPTOGRAPHIC': return <Database className="w-4 h-4 text-purple-400" />;
      default: return <ShieldAlert className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[80vh] bg-[#0c121e] border border-cyan-500/40 rounded-xl flex flex-col overflow-hidden font-mono text-sm shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#080d16] border-b border-cyan-500/30">
          <div className="flex items-center space-x-2.5 text-cyan-400">
            <FileText className="w-5 h-5" />
            <span className="font-bold tracking-wider text-sm uppercase">DISCOVERED EVIDENCE LEDGER ({evidence.length})</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-100 p-1 rounded hover:bg-slate-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#090e18]">
          {evidence.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <p className="text-base font-semibold text-slate-400 mb-1">No Evidence Recovered Yet</p>
              <p className="text-xs">
                Inspect physical devices, terminals, and network controllers across the facility to uncover critical clues.
              </p>
            </div>
          ) : (
            evidence.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-lg bg-[#11192a] border border-cyan-500/20 hover:border-cyan-500/40 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    {getCategoryIcon(item.category)}
                    <span className="font-bold text-slate-200">{item.title}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-[10px]">
                      {item.category}
                    </span>
                    <span className="text-slate-400">{item.timestamp}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  <span className="text-slate-500">Source:</span> {item.source}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{item.summary}</p>

                {item.data && (
                  <div className="p-2.5 rounded bg-[#070b13] border border-slate-700/60 font-mono text-xs text-cyan-300">
                    {item.data}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#080d16] border-t border-cyan-500/30 text-xs text-slate-400 flex justify-between items-center">
          <span>Press [TAB] or [ESC] to return to mission</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded font-semibold text-xs"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};
