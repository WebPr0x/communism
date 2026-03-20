import React from 'react';
import {
  AlertTriangle,
  CheckCircle,
  XCircle,
  Crosshair,
  Target,
  Activity,
  DollarSign,
  Scale,
  Swords,
  Shield,
  Globe,
  Landmark,
  FlaskConical,
  BookOpen,
  Cpu,
  Lock,
  TrendingUp,
  Megaphone,
  Satellite,
  Flag,
} from 'lucide-react';
import * as Icons from 'lucide-react';
import { TECH_TREE, DOMESTIC_POLICIES } from '../constants';
import { formatMoney } from '../utils';
import ProgressBar from './ProgressBar';

export default function PresidencyPhase({
  player,
  termNum,
  presidencyTurn,
  presidencyStats,
  researchPoints,
  militaryPower,
  globalCountries,
  globalTension,
  unlockedTech,
  passedLaws,
  presidencyLogs,
  modalEvent,
  setModalEvent,
  activeOperation,
  setActiveOperation,
  activePresidencyTab,
  setActivePresidencyTab,
  onAdvancePresidencyTurn,
  onPassPolicy,
  onBuyTech,
  onInitiateOperation,
}) {
  return (
    <div className="h-screen bg-slate-950 text-slate-300 flex flex-col font-sans overflow-hidden">
      {modalEvent && (
        <div className="fixed inset-0 bg-black/80 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 max-w-md w-full text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />
            <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">{modalEvent.title}</h2>
            <p className="text-slate-400 mb-8">{modalEvent.desc}</p>
            <button
              onClick={() => setModalEvent(null)}
              className="px-8 py-3 bg-slate-800 text-white hover:bg-slate-700 rounded-xl w-full font-bold uppercase tracking-widest transition-colors"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}

      {activeOperation && (
        <div className="fixed inset-0 bg-black/90 z-[55] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 max-w-2xl w-full relative overflow-hidden flex flex-col max-h-[90vh]">
            {activeOperation.step === 'select' && (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                    <Target className="w-6 h-6 text-red-500" /> TARGET: {activeOperation.targetName}
                  </h2>
                  <button onClick={() => setActiveOperation(null)} className="text-slate-500 hover:text-white">
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-3 overflow-y-auto pr-2">
                  <button
                    onClick={() => onInitiateOperation(activeOperation.countryId, 'DIPLOMACY')}
                    className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center justify-between hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-900/30 rounded-lg text-blue-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-white text-lg">Diplomatic Summit</div>
                        <div className="text-xs text-slate-400">Lowers Tension. Chance to neutralize threat.</div>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-slate-400">
                      <div>25 PC</div>
                      <div>$500K</div>
                    </div>
                  </button>
                  <button
                    onClick={() => onInitiateOperation(activeOperation.countryId, 'SANCTIONS')}
                    className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center justify-between hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-yellow-900/30 rounded-lg text-yellow-500">
                        <Landmark className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-white text-lg">Economic Sanctions</div>
                        <div className="text-xs text-slate-400">Permanently reduces enemy max defense by 15%.</div>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-slate-400">
                      <div>15 PC</div>
                      <div>$1.0M</div>
                    </div>
                  </button>
                  <button
                    disabled={!unlockedTech.cyber}
                    onClick={() => onInitiateOperation(activeOperation.countryId, 'CYBER')}
                    className={`w-full p-4 border rounded-xl flex items-center justify-between transition-colors ${
                      unlockedTech.cyber
                        ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 cursor-pointer'
                        : 'bg-slate-900/50 border-slate-800 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-900/30 rounded-lg text-purple-400">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-white text-lg flex items-center gap-2">
                          Cyber Offensive {!unlockedTech.cyber && <Lock className="w-4 h-4" />}
                        </div>
                        <div className="text-xs text-slate-400">Low risk infrastructure attack. (15-30 DMG)</div>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-red-400">10 MP</div>
                  </button>
                  <button
                    onClick={() => onInitiateOperation(activeOperation.countryId, 'AIRSTRIKE')}
                    className="w-full p-4 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center justify-between hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-orange-900/30 rounded-lg text-orange-500">
                        <Crosshair className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-white text-lg">Precision Airstrike</div>
                        <div className="text-xs text-slate-400">Moderate risk. (30-60 DMG)</div>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-red-400">25 MP</div>
                  </button>
                  <button
                    onClick={() => onInitiateOperation(activeOperation.countryId, 'INVASION')}
                    className="w-full p-4 bg-red-900/20 border border-red-900/50 rounded-xl flex items-center justify-between hover:bg-red-900/40 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-red-600 rounded-lg text-white">
                        <Swords className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-red-400 text-lg">Ground Invasion</div>
                        <div className="text-xs text-red-300/70">High risk. (80-150 DMG)</div>
                      </div>
                    </div>
                    <div className="text-right text-xs font-mono font-bold text-red-400">75 MP</div>
                  </button>
                </div>
              </>
            )}
            {(activeOperation.step === 'processing' || activeOperation.step === 'result') && (
              <div className="flex-1 flex flex-col font-mono">
                <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Activity className="w-6 h-6 text-blue-500 animate-pulse" /> OPERATION FEED
                </h2>
                <div className="flex-1 bg-black rounded-lg border border-slate-800 p-4 space-y-2 overflow-y-auto mb-6 min-h-[200px]">
                  {activeOperation.log.map((line, i) => (
                    <div key={i} className="text-sm text-green-400 animate-in fade-in slide-in-from-left-2 duration-300">
                      <span className="opacity-50 mr-2">&gt;</span>
                      {line}
                    </div>
                  ))}
                  {activeOperation.step === 'processing' && (
                    <div className="text-sm text-green-400 animate-pulse">
                      <span className="opacity-50 mr-2">&gt;</span>_
                    </div>
                  )}
                </div>
                {activeOperation.step === 'result' && (
                  <button
                    onClick={() => setActiveOperation(null)}
                    className="w-full py-4 bg-slate-800 text-white font-bold tracking-widest uppercase rounded-xl hover:bg-slate-700 transition-colors"
                  >
                    Close Feed
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <header className="bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center z-10 shadow-lg flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            {player.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-black text-xl leading-none text-white tracking-wide">POTUS {player.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-[10px] text-blue-400 font-bold uppercase tracking-widest">
              <Shield className="w-3 h-3" /> Term {termNum} Command Center
            </div>
          </div>
        </div>
        <div className="flex items-center gap-8 bg-slate-950 px-6 py-2 rounded-xl border border-slate-800">
          <div className="text-center">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 flex items-center gap-1 justify-center">
              <DollarSign className="w-3 h-3 text-emerald-500" /> Treasury
            </p>
            <p className="font-mono font-bold text-emerald-400 text-lg">{formatMoney(player.funds)}</p>
          </div>
          <div className="text-center pl-6 border-l border-slate-800">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 flex items-center gap-1 justify-center">
              <Scale className="w-3 h-3 text-purple-500" /> Pol. Capital
            </p>
            <p className="font-mono font-bold text-purple-400 text-lg">{presidencyStats.politicalCapital} PC</p>
          </div>
          <div className="text-center pl-6 border-l border-slate-800">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 flex items-center gap-1 justify-center">
              <Swords className="w-3 h-3 text-red-500" /> Military
            </p>
            <p className="font-mono font-bold text-red-400 text-lg">{militaryPower} MP</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Fiscal Quarter</p>
            <p className="font-mono font-bold text-white text-xl bg-slate-800 px-3 py-0.5 rounded border border-slate-700">
              {presidencyTurn} / 16
            </p>
          </div>
          <button
            onClick={onAdvancePresidencyTurn}
            className="px-8 py-4 bg-blue-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all active:scale-95 text-sm border border-blue-400"
          >
            End Quarter
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-slate-900 border-r border-slate-800 p-4 flex flex-col gap-6 relative z-10">
          <nav className="space-y-2 mt-2">
            <button
              onClick={() => setActivePresidencyTab('GLOBAL')}
              className={`w-full p-3 flex items-center gap-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                activePresidencyTab === 'GLOBAL'
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <Globe className="w-5 h-5" /> War Room
            </button>
            <button
              onClick={() => setActivePresidencyTab('DOMESTIC')}
              className={`w-full p-3 flex items-center gap-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                activePresidencyTab === 'DOMESTIC'
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <Landmark className="w-5 h-5" /> Domestic
            </button>
            <button
              onClick={() => setActivePresidencyTab('RESEARCH')}
              className={`w-full p-3 flex items-center gap-3 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                activePresidencyTab === 'RESEARCH'
                  ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              <FlaskConical className="w-5 h-5" /> R&D Labs
            </button>
          </nav>
          <div className="space-y-6 pt-4 border-t border-slate-800">
            <div>
              <ProgressBar
                value={presidencyStats.approval}
                color={presidencyStats.approval > 50 ? 'bg-blue-500' : 'bg-red-500'}
                label="Approval Rating"
              />
            </div>
            <div>
              <ProgressBar value={presidencyStats.economy} color="bg-emerald-500" label="Economy Health" />
            </div>
            <div>
              <ProgressBar
                value={globalTension}
                color={globalTension > 70 ? 'bg-red-600 animate-pulse' : 'bg-orange-500'}
                label="Global Tension"
              />
            </div>
          </div>
          <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col mt-4">
            <div className="p-2 border-b border-slate-800 bg-slate-900 text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">
              Briefing Log
            </div>
            <div className="p-3 overflow-y-auto space-y-3 flex-1">
              {presidencyLogs.map((log, i) => (
                <div key={i} className="text-[10px] text-slate-400 leading-tight">
                  <span className="text-blue-500 font-bold mr-1">Q{log.qtr}:</span>
                  {log.text}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1 relative bg-slate-950 overflow-y-auto">
          {activePresidencyTab === 'GLOBAL' && (
            <div className="p-8 max-w-6xl mx-auto">
              <div className="mb-8 border-b border-slate-800 pb-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-4">
                  <Globe className="w-8 h-8 text-blue-500" /> Geopolitical Theater
                </h2>
                <p className="text-slate-500 mt-2 font-mono text-sm">
                  Select a target nation to deploy diplomatic or military assets.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {globalCountries.map((country) => {
                  const isAnnexed = country.status === 'Annexed';
                  const isAllied = country.status === 'Neutral' && country.threat < 15;
                  const defPct = (country.defense / country.maxDefense) * 100;
                  let cardStyle = 'bg-slate-900 border-slate-800';
                  if (isAnnexed) cardStyle = 'bg-blue-900/10 border-blue-900';
                  else if (isAllied) cardStyle = 'bg-emerald-900/10 border-emerald-900';
                  else if (country.status === 'Hostile') cardStyle = 'bg-red-900/10 border-red-900/50';
                  return (
                    <div
                      key={country.id}
                      className={`p-6 rounded-2xl border-2 shadow-xl relative overflow-hidden flex flex-col ${cardStyle}`}
                    >
                      {isAnnexed && (
                        <div className="absolute top-0 right-0 p-3 bg-blue-600 rounded-bl-xl shadow-lg">
                          <Flag className="w-5 h-5 text-white" />
                        </div>
                      )}
                      {isAllied && !isAnnexed && (
                        <div className="absolute top-0 right-0 p-3 bg-emerald-600 rounded-bl-xl shadow-lg">
                          <BookOpen className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-wide">
                            {country.name}
                          </h3>
                          <div className="flex gap-2 text-xs font-bold uppercase tracking-widest">
                            <span
                              className={
                                isAnnexed ? 'text-blue-400' : isAllied ? 'text-emerald-400' : 'text-red-400'
                              }
                            >
                              {country.status}
                            </span>
                            <span className="text-slate-600">|</span>
                            <span className="text-slate-500">Threat: {country.threat}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4 mb-8">
                        <div>
                          <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 mb-1">
                            <span>Military Integrity</span>
                            <span className="font-mono">
                              {Math.ceil(country.defense)} / {country.maxDefense}
                            </span>
                          </div>
                          <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${isAnnexed ? 'bg-blue-500' : 'bg-red-500'}`}
                              style={{ width: `${defPct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-auto">
                        {!isAnnexed && !isAllied && (
                          <button
                            onClick={() =>
                              setActiveOperation({
                                countryId: country.id,
                                step: 'select',
                                log: [],
                                targetName: country.name,
                              })
                            }
                            className="w-full py-4 bg-slate-950 hover:bg-slate-800 text-slate-300 font-black tracking-widest uppercase rounded-xl border border-slate-700 hover:border-slate-500 transition-all flex items-center justify-center gap-3"
                          >
                            <Crosshair className="w-5 h-5 text-red-500" /> Command Assets
                          </button>
                        )}
                        {isAllied && !isAnnexed && (
                          <div className="w-full py-4 bg-emerald-900/20 text-emerald-400 font-bold rounded-xl border border-emerald-900/50 text-center text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                            <CheckCircle className="w-4 h-4" /> Stable Ally
                          </div>
                        )}
                        {isAnnexed && (
                          <div className="w-full py-4 bg-blue-900/20 text-blue-400 font-bold rounded-xl border border-blue-900/50 text-center text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                            <Shield className="w-4 h-4" /> Region Secured
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activePresidencyTab === 'DOMESTIC' && (
            <div className="p-8 max-w-5xl mx-auto">
              <div className="mb-8 border-b border-slate-800 pb-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-4">
                  <Landmark className="w-8 h-8 text-purple-500" /> Domestic Policy
                </h2>
                <p className="text-slate-500 mt-2 font-mono text-sm">
                  Draft and pass major legislation to shape the nation's future.
                </p>
              </div>
              <div className="space-y-4">
                {DOMESTIC_POLICIES.map((policy) => {
                  const isPassed = passedLaws.includes(policy.id);
                  const canAfford =
                    player.funds >= policy.cost && presidencyStats.politicalCapital >= policy.pcCost;
                  return (
                    <div
                      key={policy.id}
                      className={`p-6 rounded-2xl border-2 flex flex-col md:flex-row items-center justify-between gap-6 transition-all ${
                        isPassed ? 'bg-purple-900/10 border-purple-900/50' : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-white">{policy.name}</h3>
                          <span className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded uppercase font-bold tracking-widest">
                            {policy.type}
                          </span>
                          {isPassed && (
                            <span className="text-[10px] px-2 py-0.5 bg-purple-900/50 text-purple-300 rounded uppercase font-bold tracking-widest flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Passed
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-400 mb-4">{policy.desc}</p>
                        <div className="flex flex-wrap gap-4 text-xs font-mono font-bold text-slate-500">
                          {policy.effects.approval && (
                            <span
                              className={
                                policy.effects.approval > 0 ? 'text-blue-400' : 'text-red-400'
                              }
                            >
                              Approval {policy.effects.approval > 0 ? '+' : ''}
                              {policy.effects.approval}%
                            </span>
                          )}
                          {policy.effects.economy && (
                            <span
                              className={
                                policy.effects.economy > 0 ? 'text-emerald-400' : 'text-red-400'
                              }
                            >
                              Economy {policy.effects.economy > 0 ? '+' : ''}
                              {policy.effects.economy}%
                            </span>
                          )}
                          {policy.effects.mp && (
                            <span className="text-red-400">Military +{policy.effects.mp}</span>
                          )}
                        </div>
                      </div>
                      {!isPassed && (
                        <button
                          onClick={() => onPassPolicy(policy)}
                          disabled={!canAfford}
                          className={`min-w-[180px] p-4 rounded-xl font-bold uppercase tracking-widest text-sm flex flex-col items-center justify-center gap-1 transition-all ${
                            canAfford
                              ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/30'
                              : 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed'
                          }`}
                        >
                          <span>Sign Bill</span>
                          <div className="flex gap-3 text-[10px] opacity-80 font-mono">
                            <span>{policy.pcCost} PC</span>
                            <span>{formatMoney(policy.cost)}</span>
                          </div>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activePresidencyTab === 'RESEARCH' && (
            <div className="p-8 max-w-5xl mx-auto">
              <div className="mb-8 border-b border-slate-800 pb-4 flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-4">
                    <FlaskConical className="w-8 h-8 text-emerald-500" /> Strategic R&D
                  </h2>
                  <p className="text-slate-500 mt-2 font-mono text-sm">
                    Invest research points to permanently upgrade national capabilities.
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">
                    Available Research
                  </p>
                  <p className="font-mono font-bold text-emerald-400 text-3xl">
                    {researchPoints} <span className="text-sm text-slate-600">RP</span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.values(TECH_TREE).map((tech) => {
                  const Icon = Icons[tech.icon] || FlaskConical;
                  const isUnlocked = unlockedTech[tech.id];
                  const canAfford = researchPoints >= tech.cost;
                  return (
                    <div
                      key={tech.id}
                      className={`p-6 rounded-2xl border-2 flex items-center gap-6 transition-all ${
                        isUnlocked ? 'bg-emerald-900/10 border-emerald-900/50' : 'bg-slate-900 border-slate-800'
                      }`}
                    >
                      <div
                        className={`p-4 rounded-xl ${
                          isUnlocked ? 'bg-emerald-900/30 text-emerald-400' : 'bg-slate-950 border border-slate-800 text-slate-500'
                        }`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-lg font-bold mb-1 ${isUnlocked ? 'text-white' : 'text-slate-300'}`}>
                          {tech.name}
                        </h3>
                        <p className="text-xs text-slate-500 mb-3">{tech.desc}</p>
                        {isUnlocked ? (
                          <div className="text-[10px] uppercase font-black tracking-widest text-emerald-500 flex items-center gap-2">
                            <CheckCircle className="w-3 h-3" /> Researched
                          </div>
                        ) : (
                          <button
                            onClick={() => onBuyTech(tech.id)}
                            disabled={!canAfford}
                            className={`text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg transition-all ${
                              canAfford
                                ? 'bg-slate-800 text-emerald-400 hover:bg-slate-700 hover:text-emerald-300'
                                : 'bg-slate-950 text-slate-600 border border-slate-800 cursor-not-allowed'
                            }`}
                          >
                            Research ({tech.cost} RP)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
