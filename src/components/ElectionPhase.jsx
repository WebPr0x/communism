import React from 'react';
import { MAP_REGIONS } from '../constants';

export default function ElectionPhase({
  player,
  opponent,
  regions,
  electionData,
  onAssumePresidency,
  onRestart,
}) {
  const isWin = electionData.playerEV >= 270;
  const pPct = (electionData.playerEV / 538) * 100;
  const oPct = (electionData.opponentEV / 538) * 100;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-start p-8 overflow-y-auto">
      <div className="max-w-6xl w-full space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-5xl font-black uppercase tracking-widest text-white drop-shadow-md">
            ELECTION NIGHT LIVE
          </h1>
          <div className="py-4 px-8 bg-slate-900 border border-slate-800 text-xl font-mono text-yellow-400 font-bold uppercase tracking-widest min-h-[4.5rem] flex items-center justify-center rounded-xl shadow-inner">
            {electionData.msg}
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
          <div className="flex justify-between items-end mb-6">
            <div className="text-left">
              <div className="text-6xl font-black text-blue-500 tracking-tighter">{electionData.playerEV}</div>
              <div className="text-sm font-bold uppercase tracking-widest text-slate-400 mt-1">{player.name}</div>
            </div>
            <div className="text-center pb-2">
              <div className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">To Win</div>
              <div className="text-2xl font-black text-white bg-slate-800 px-4 py-1 rounded-lg border border-slate-700">
                270
              </div>
            </div>
            <div className="text-right">
              <div className="text-6xl font-black text-red-500 tracking-tighter">{electionData.opponentEV}</div>
              <div className="text-sm font-bold uppercase tracking-widest text-slate-400 mt-1">{opponent.name}</div>
            </div>
          </div>
          <div className="w-full h-10 bg-slate-950 rounded-full relative overflow-hidden border border-slate-800 flex shadow-inner">
            <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${pPct}%` }} />
            <div className="h-full flex-1" />
            <div className="h-full bg-red-500 transition-all duration-1000" style={{ width: `${oPct}%` }} />
            <div className="absolute top-0 bottom-0 left-1/2 w-1.5 bg-yellow-400 z-10 -translate-x-1/2 shadow-[0_0_15px_rgba(250,204,21,1)]" />
          </div>
        </div>

        <div className="relative w-full aspect-[8/5] max-h-[600px] bg-slate-900 rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden flex items-center justify-center p-4">
          <div className="relative w-full max-w-[800px] aspect-[8/5]">
            <svg
              viewBox="0 0 800 500"
              className="absolute inset-0 w-full h-full drop-shadow-2xl"
              preserveAspectRatio="xMidYMid meet"
            >
              {regions.map((r) => {
                const p = MAP_REGIONS[r.id];
                const prog = electionData.regionProgress[r.id] ?? 0;
                const res = electionData.results ? electionData.results[r.id] : null;
                let fill = '#1e293b';
                if (prog > 0 && res) {
                  if (prog >= 100) fill = res.winner === 'PLAYER' ? '#3b82f6' : '#ef4444';
                  else fill = res.winner === 'PLAYER' ? '#1e3a8a' : '#7f1d1d';
                }
                return (
                  <polygon
                    key={`poly-${r.id}`}
                    points={p.points}
                    fill={fill}
                    stroke="#0f172a"
                    strokeWidth="5"
                    strokeLinejoin="round"
                    className="transition-colors duration-700"
                  />
                );
              })}
            </svg>
            {regions.map((r) => {
              const p = MAP_REGIONS[r.id];
              const prog = electionData.regionProgress[r.id] ?? 0;
              const isCalled = prog >= 100;
              return (
                <div
                  key={`label-${r.id}`}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none"
                  style={{
                    left: `${(p.cx / 800) * 100}%`,
                    top: `${(p.cy / 500) * 100}%`,
                  }}
                >
                  <div className="text-center drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                    <h3 className="text-white font-black text-[10px] md:text-sm uppercase tracking-wider leading-tight">
                      {r.name}
                    </h3>
                    <p className="text-slate-300 font-bold text-xs md:text-lg leading-none mb-1.5">{r.ev} EV</p>
                    <div className="bg-slate-950/90 backdrop-blur-md rounded-lg p-1.5 border border-slate-700/50 flex flex-col items-center min-w-[70px] md:min-w-[100px] shadow-2xl">
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-1">
                        <div
                          className="h-full bg-yellow-400 transition-all duration-200 ease-linear shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                          style={{ width: `${prog}%` }}
                        />
                      </div>
                      <span className="text-[7px] md:text-[9px] text-slate-400 uppercase font-black tracking-widest">
                        {isCalled ? '✓ CALLED' : `${Math.floor(prog)}% IN`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {electionData.finished && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col items-center space-y-8 pt-6">
            {isWin ? (
              <button
                onClick={onAssumePresidency}
                className="px-10 py-5 bg-blue-600 text-white font-black tracking-widest uppercase rounded-2xl hover:bg-blue-500 transition-all shadow-[0_0_40px_rgba(37,99,235,0.4)] text-xl w-full max-w-lg hover:scale-105"
              >
                Assume the Presidency
              </button>
            ) : (
              <button
                onClick={onRestart}
                className="px-10 py-5 bg-slate-800 text-white font-black tracking-widest uppercase rounded-2xl hover:bg-slate-700 transition-colors text-xl w-full max-w-lg border border-slate-600"
              >
                Concede & Restart
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
