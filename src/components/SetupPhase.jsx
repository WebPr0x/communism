import React from 'react';
import * as Icons from 'lucide-react';
import { PARTIES, BACKGROUNDS } from '../constants';
import { hasSavedGame } from '../utils';

export default function SetupPhase({ player, setPlayer, opponent, setOpponent, onLaunch, onLoadGame, modalEvent, setModalEvent }) {
  const saved = hasSavedGame();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-200">
      {modalEvent && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center">
            <h2 className="text-xl font-bold text-white mb-2">{modalEvent.title}</h2>
            <p className="text-slate-400 mb-6">{modalEvent.desc}</p>
            <button onClick={() => setModalEvent?.(null)} className="px-6 py-2 bg-slate-700 text-white rounded-lg w-full font-bold hover:bg-slate-600">Close</button>
          </div>
        </div>
      )}
      <div className="max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl shadow-blue-900/20 overflow-hidden flex flex-col md:flex-row">
        <div className="bg-slate-950 p-10 flex flex-col justify-center border-r border-slate-800 md:w-2/5">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 leading-tight tracking-tight">
            PATH TO
            <br />
            <span className="text-blue-500">POWER</span>
          </h1>
          <p className="text-slate-500 text-sm mb-10 tracking-widest uppercase">Political & Global Sim</p>
          <div className="p-5 bg-slate-900 rounded-xl text-left border border-slate-800 shadow-inner">
            <p className="text-xs text-slate-500 font-bold uppercase mb-2 tracking-wider">Candidate Profile</p>
            <p className="text-white font-bold text-xl mb-1">{player.name}</p>
            <p className={`text-sm font-semibold tracking-wide ${PARTIES[player.party].text}`}>
              {PARTIES[player.party].name}
            </p>
          </div>
        </div>

        <div className="p-8 space-y-8 md:w-3/5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Candidate Name
            </label>
            <input
              type="text"
              value={player.name}
              onChange={(e) => setPlayer({ ...player, name: e.target.value })}
              className="w-full px-5 py-4 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Political Party
            </label>
            <div className="grid grid-cols-3 gap-3">
              {Object.keys(PARTIES).map((key) => {
                const p = PARTIES[key];
                const isSelected = player.party === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setPlayer({ ...player, party: key });
                      setOpponent((prev) => ({
                        ...prev,
                        party: key === 'LIBERAL' ? 'CONSERVATIVE' : key === 'CONSERVATIVE' ? 'LIBERAL' : 'CONSERVATIVE',
                      }));
                    }}
                    className={`p-4 rounded-xl border-2 transition-all flex justify-center items-center ${
                      isSelected ? `${p.border} ${p.color} text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]` : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-sm">{p.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
              Origin Story
            </label>
            <div className="grid grid-cols-1 gap-3">
              {BACKGROUNDS.map((bg) => {
                const isSelected = player.background === bg.id;
                const Icon = Icons[bg.icon];
                return (
                  <button
                    key={bg.id}
                    onClick={() =>
                      setPlayer({
                        ...player,
                        background: bg.id,
                        funds: bg.startFunds,
                        momentum: bg.startMomentum,
                      })
                    }
                    className={`p-4 rounded-xl border-2 transition-all flex items-center gap-5 text-left ${
                      isSelected ? 'border-blue-500 bg-blue-900/10' : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className={`font-bold mb-1 ${isSelected ? 'text-white' : 'text-slate-300'}`}>{bg.name}</div>
                      <div className="text-xs text-slate-500">{bg.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            {saved && (
              <button
                onClick={onLoadGame}
                className="flex-1 py-5 bg-slate-700 text-white font-bold tracking-widest uppercase rounded-xl hover:bg-slate-600 transition-all border border-slate-600"
              >
                Load Game
              </button>
            )}
            <button
              onClick={onLaunch}
              className="flex-1 py-5 bg-blue-600 text-white font-black tracking-widest uppercase rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/50 mt-4 active:scale-95"
            >
              {saved ? 'New Campaign' : 'Launch Campaign'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
