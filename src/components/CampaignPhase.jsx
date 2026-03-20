import React from 'react';
import { DollarSign, Award, Users } from 'lucide-react';
import { PARTIES } from '../constants';
import { formatMoney, calculatePolls } from '../utils';
import ProgressBar from './ProgressBar';

export default function CampaignPhase({
  player,
  opponent,
  regions,
  playerSupport,
  opponentSupport,
  logs,
  turn,
  maxTurns,
  modalEvent,
  setModalEvent,
  onCampaignAction,
  onAdvanceTurn,
  onSaveGame,
}) {
  const pollData = calculatePolls(regions, playerSupport, opponentSupport);
  const partyColor = PARTIES[player.party].text;
  const partyBg = PARTIES[player.party].color;

  return (
    <div className="h-screen bg-slate-50 flex flex-col font-sans text-slate-800 overflow-hidden">
      {modalEvent && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center">
            <h2 className="text-xl font-bold mb-2">{modalEvent.title}</h2>
            <p className="text-slate-600 mb-6">{modalEvent.desc}</p>
            <button
              onClick={() => setModalEvent(null)}
              className="px-6 py-2 bg-slate-800 text-white rounded-lg w-full font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <header className="bg-white border-b border-slate-200 p-4 flex justify-between items-center z-10 flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl ${partyBg} flex items-center justify-center text-white font-bold text-2xl shadow-sm`}
          >
            {player.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-black text-xl leading-none mb-1">{player.name}</h1>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{PARTIES[player.party].name}</p>
          </div>
        </div>
        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">War Chest</p>
            <p className="font-mono font-bold text-emerald-600 text-lg">{formatMoney(player.funds)}</p>
          </div>
          <div className="text-center w-40">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">National Poll</p>
            <ProgressBar value={pollData.nationalPolling} color={partyBg} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onSaveGame && (
            <button
              onClick={onSaveGame}
              className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg"
            >
              Save
            </button>
          )}
          <button
            onClick={onAdvanceTurn}
            className="px-8 py-3 bg-slate-900 text-white font-black tracking-widest uppercase rounded-xl hover:bg-slate-800 shadow-lg transition-all active:scale-95 text-sm"
          >
            End Week {turn}/{maxTurns}
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex">
        <aside className="w-80 bg-white border-r border-slate-200 p-6 flex flex-col gap-6 overflow-y-auto shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-0">
          <div className="space-y-4">
            <ProgressBar value={player.stamina} color="bg-orange-500" label="Stamina" showText={false} />
            <ProgressBar value={player.momentum} color="bg-purple-500" label="Momentum" showText={false} />
          </div>
          <div className="space-y-3">
            <button
              onClick={() => onCampaignAction('FUNDRAISE')}
              className="w-full p-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl hover:bg-emerald-100 flex items-center gap-4 transition-colors text-left group"
            >
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="font-bold text-sm">Gala Dinner</div>
                <div className="text-[10px] opacity-70 uppercase tracking-wider font-bold">-20 Stamina</div>
              </div>
            </button>
          </div>
          <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-100 overflow-y-auto">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Live Feed</h3>
            <div className="space-y-3">
              {logs.map((log, i) => (
                <div key={i} className="text-xs text-slate-600 border-l-2 border-slate-300 pl-3 py-1">
                  <span className="font-bold text-slate-800 block mb-0.5">Week {log.week}</span>
                  {log.text}
                </div>
              ))}
            </div>
          </div>
        </aside>
        <section className="flex-1 bg-slate-100 p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-4xl font-black text-slate-800">{pollData.playerEV}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">
                    Your Votes
                  </div>
                </div>
                <Award className={`w-10 h-10 ${partyColor} opacity-20`} />
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center text-white">
                <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Target EV</div>
                <div className="text-3xl font-black text-yellow-400">270</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                <div className="text-right w-full">
                  <div className="text-4xl font-black text-slate-800">{pollData.opponentEV}</div>
                  <div className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">Opponent</div>
                </div>
                <Users className="w-10 h-10 text-slate-400 opacity-20 -ml-10" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {regions.map((region) => {
                const pSupport = playerSupport[region.id] ?? 0.5;
                const isWinning = pSupport > 0.5;
                const cardBorder =
                  pSupport > 0.55
                    ? player.party === 'LIBERAL'
                      ? 'border-blue-500'
                      : 'border-red-500'
                    : pSupport < 0.45
                      ? player.party === 'LIBERAL'
                        ? 'border-red-500'
                        : 'border-blue-500'
                      : 'border-yellow-400';

                return (
                  <div
                    key={region.id}
                    className={`bg-white rounded-xl shadow-sm p-5 border-t-4 ${cardBorder}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-slate-800 leading-tight mb-1">{region.name}</h3>
                        <div className="flex gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 rounded text-slate-500">
                            {region.ev} EV
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 rounded text-amber-700">
                            {region.keyIssue}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`text-xl font-black tracking-tighter ${isWinning ? partyColor : 'text-slate-400'}`}
                      >
                        {(pSupport * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="mb-5">
                      <ProgressBar value={pSupport * 100} color={isWinning ? partyBg : 'bg-slate-300'} showText={false} />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onCampaignAction('RALLY', region.id)}
                        className="px-2 py-2 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors uppercase tracking-wider text-slate-600"
                      >
                        Rally $50k
                      </button>
                      <button
                        onClick={() => onCampaignAction('ADS', region.id)}
                        className="px-2 py-2 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors uppercase tracking-wider text-slate-600"
                      >
                        Ads $200k
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
