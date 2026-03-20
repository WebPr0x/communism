import React from 'react';

export default function ProgressBar({ value, color = 'bg-blue-600', showText = true, label = null }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase mb-1">
          <span>{label}</span>
          <span>{Math.floor(value)}%</span>
        </div>
      )}
      <div className="w-full bg-slate-200/20 rounded-full h-3 relative overflow-hidden border border-slate-700/50">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
        {showText && !label && (
          <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow-md">
            {value.toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  );
}
