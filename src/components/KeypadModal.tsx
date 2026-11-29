import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';
import { KeyRound, X, Check, Delete } from 'lucide-react';

interface KeypadModalProps {
  doorType: 'exterior' | 'lobby';
  onClose: () => void;
  onSuccess: () => void;
}

export const KeypadModal: React.FC<KeypadModalProps> = ({
  doorType,
  onClose,
  onSuccess,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const expectedCode = doorType === 'exterior' ? '4821' : 'SVC-7749';
  const doorTitle = doorType === 'exterior'
    ? 'CASINO MAIN ENTRANCE — SECURITY ACCESS KEYPAD'
    : 'RESTRICTED SERVICE ACCESS — INTERLOCK KEYPAD';

  const handleDigit = (char: string) => {
    sound.playKeyClick();
    if (error) setError(false);
    if (code.length < 10) {
      setCode((prev) => prev + char);
    }
  };

  const handleBackspace = () => {
    sound.playKeyClick();
    setCode((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = code.trim().toUpperCase();
    const isMatch =
      doorType === 'exterior'
        ? clean === '4821'
        : clean === 'SVC-7749' || clean === '7749' || clean === 'SVC7749';

    if (isMatch) {
      setSuccess(true);
      sound.playDoorUnlock();
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 700);
    } else {
      setError(true);
      sound.playAccessDenied();
      setTimeout(() => {
        setCode('');
      }, 600);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-sm bg-[#0d1422] border border-cyan-500/40 rounded-xl p-6 shadow-2xl font-mono">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-700">
          <div className="flex items-center space-x-2 text-cyan-400">
            <KeyRound className="w-5 h-5" />
            <span className="text-xs font-bold tracking-wider">DOOR ACCESS TERMINAL</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-[11px] text-slate-400 mt-2 mb-4 uppercase">{doorTitle}</p>

        {/* Display Screen */}
        <div className={`p-4 rounded-lg border text-center text-xl font-bold tracking-widest mb-6 transition-all ${
          success
            ? 'bg-emerald-950/60 border-emerald-500 text-emerald-400'
            : error
            ? 'bg-red-950/60 border-red-500 text-red-400 animate-pulse'
            : 'bg-[#080d16] border-cyan-500/30 text-cyan-300'
        }`}>
          {success ? 'ACCESS GRANTED' : error ? 'ACCESS DENIED' : (code || 'ENTER CODE')}
        </div>

        {/* Keypad Buttons */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              onClick={() => handleDigit(digit)}
              className="py-3 bg-[#131c2e] hover:bg-cyan-950/80 active:bg-cyan-900 border border-slate-700/80 hover:border-cyan-500/50 text-slate-100 text-lg font-bold rounded transition-all"
            >
              {digit}
            </button>
          ))}
          {doorType === 'lobby' ? (
            <button
              onClick={() => handleDigit('-')}
              className="py-3 bg-[#131c2e] hover:bg-cyan-950/80 border border-slate-700/80 text-cyan-400 text-lg font-bold rounded"
            >
              -
            </button>
          ) : (
            <button
              onClick={() => handleDigit('0')}
              className="py-3 bg-[#131c2e] hover:bg-cyan-950/80 border border-slate-700/80 text-slate-100 text-lg font-bold rounded"
            >
              0
            </button>
          )}

          {doorType === 'lobby' ? (
            <button
              onClick={() => handleDigit('0')}
              className="py-3 bg-[#131c2e] hover:bg-cyan-950/80 border border-slate-700/80 text-slate-100 text-lg font-bold rounded"
            >
              0
            </button>
          ) : (
            <button
              onClick={handleBackspace}
              className="py-3 bg-[#131c2e] hover:bg-red-950/60 border border-slate-700/80 text-red-400 rounded flex items-center justify-center"
            >
              <Delete className="w-5 h-5" />
            </button>
          )}

          {doorType === 'lobby' ? (
            <button
              onClick={handleBackspace}
              className="py-3 bg-[#131c2e] hover:bg-red-950/60 border border-slate-700/80 text-red-400 rounded flex items-center justify-center"
            >
              <Delete className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => handleSubmit()}
              className="py-3 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 font-bold rounded flex items-center justify-center"
            >
              <Check className="w-5 h-5" />
            </button>
          )}
        </div>

        {doorType === 'lobby' && (
          <div className="grid grid-cols-3 gap-2 mb-4">
            {['S', 'V', 'C'].map((char) => (
              <button
                key={char}
                onClick={() => handleDigit(char)}
                className="py-2.5 bg-[#172238] hover:bg-cyan-950 border border-cyan-500/40 text-cyan-300 font-bold rounded"
              >
                {char}
              </button>
            ))}
          </div>
        )}

        <button
          onClick={() => handleSubmit()}
          className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-black font-bold tracking-wider rounded shadow-lg transition-all"
        >
          AUTHENTICATE
        </button>
      </div>
    </div>
  );
};
