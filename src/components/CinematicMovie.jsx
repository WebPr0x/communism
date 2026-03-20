import React, { useState, useEffect } from 'react';
import { Lock, Terminal } from 'lucide-react';

export default function CinematicMovie({ onComplete, playerName, termNum }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      { delay: 1000, step: 1 },
      { delay: 2500, step: 2 },
      { delay: 4000, step: 3 },
      { delay: 6000, step: 4 },
      { delay: 8500, step: 5 },
      { delay: 9500, step: 6 },
    ];
    sequence.forEach(({ delay, step: s }) => setTimeout(() => setStep(s), delay));
    const finalTimer = setTimeout(onComplete, 10500);
    return () => clearTimeout(finalTimer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ${
        step >= 6 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-3xl p-8 font-mono text-center relative">
        <div className="absolute top-4 right-4 text-red-500 text-xs animate-pulse flex items-center gap-2">
          <Lock className="w-4 h-4" /> SECURE CONNECTION
        </div>

        {step >= 1 && (
          <div className="text-green-500 text-sm mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500 text-left">
            INITIATING TERM {termNum} PROTOCOLS...
          </div>
        )}
        {step >= 2 && (
          <div className="text-red-500 text-3xl md:text-5xl font-black tracking-[0.5em] mb-8 animate-in zoom-in duration-700">
            CLASSIFIED
          </div>
        )}
        {step >= 3 && (
          <div className="text-slate-400 text-lg md:text-xl mb-8 animate-in fade-in duration-1000 flex items-center justify-center gap-3">
            <Terminal className="w-5 h-5 animate-spin" /> Authenticating Commander in Chief...
          </div>
        )}
        {step >= 4 && (
          <div className="text-white text-4xl md:text-6xl font-bold tracking-wider mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            WELCOME, PRESIDENT <span className="text-blue-500 uppercase">{playerName}</span>
          </div>
        )}
        {step >= 5 && (
          <div className="text-green-400 text-sm animate-pulse">
            ESTABLISHING UPLINK TO SITUATION ROOM...
          </div>
        )}
      </div>
      <button
        onClick={onComplete}
        className="absolute bottom-8 right-8 text-slate-500 text-sm hover:text-white transition-colors uppercase tracking-widest"
      >
        Skip Command &gt;&gt;
      </button>
    </div>
  );
}
