import React from 'react';
import { Shield, Clock, AlertTriangle, Play, ChevronRight, Lock } from 'lucide-react';

interface BriefingModalProps {
  onStart: () => void;
  onCancel: () => void;
}

export const BriefingModal: React.FC<BriefingModalProps> = ({ onStart, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md select-none font-mono text-slate-200">
      <div className="relative w-full max-w-2xl bg-[#0c121e] border border-cyan-500/40 rounded-xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#080d16] border-b border-cyan-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 text-cyan-400">
            <Shield className="w-5 h-5" />
            <span className="font-bold tracking-wider text-sm uppercase">
              TACTICAL MISSION BRIEFING // OPERATION BLACKSITE
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-[11px] font-bold">
            TOP SECRET
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 bg-[#090e18] text-xs sm:text-sm">
          {/* Situation Box */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
              1. SITUATION & LOCATION
            </div>
            <p className="text-slate-300 leading-relaxed font-sans text-xs sm:text-sm">
              Intelligence indicates that a clandestine cybersecurity syndicate operates an air-gapped data archive beneath the luxury <strong className="text-slate-100">Onyx Horizon Casino & Resort</strong>. You have arrived at the exterior perimeter under cover of night.
            </p>
          </div>

          {/* Mission Objective */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
              2. PRIMARY OBJECTIVE
            </div>
            <p className="text-slate-300 leading-relaxed font-sans text-xs sm:text-sm">
              Infiltrate the facility, investigate connected environmental equipment and computer consoles, analyze simulated logs and network topologies, bypass internal access barriers, reach the central server vault, and extract the encrypted flag token.
            </p>
          </div>

          {/* Operational Constraints */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-[#111928] border border-cyan-500/20 flex items-start space-x-3">
              <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-slate-200">20-MINUTE TIMEOUT</div>
                <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                  Automated physical lockdown activates at 00:00. Timer continues while exploring.
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#111928] border border-cyan-500/20 flex items-start space-x-3">
              <Lock className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-slate-200">UNASSISTED DISCOVERY</div>
                <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                  The attack path is unmapped. You must deduce vulnerabilities through gameplay.
                </div>
              </div>
            </div>
          </div>

          {/* Rules of Engagement */}
          <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-200/90 flex items-center space-x-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>
              All devices, consoles, networks, and commands are 100% simulated in-game. No real networks or hosts are accessed.
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#080d16] border-t border-cyan-500/30 flex items-center justify-between">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            RETURN TO LANDING
          </button>

          <button
            onClick={onStart}
            className="group flex items-center space-x-2 px-6 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs tracking-wider transition-all shadow-lg shadow-cyan-500/30"
          >
            <span>START MISSION (20:00)</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
