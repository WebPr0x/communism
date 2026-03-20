import React, { useState, useEffect, useCallback } from 'react';
import {
  INITIAL_REGIONS,
  INITIAL_COUNTRIES,
  PARTIES,
  CAMPAIGN_EVENTS,
  TECH_TREE,
  DOMESTIC_POLICIES,
} from './constants';
import { formatMoney, saveGame as saveGameUtil, loadGame as loadGameUtil } from './utils';
import SetupPhase from './components/SetupPhase';
import CampaignPhase from './components/CampaignPhase';
import ElectionPhase from './components/ElectionPhase';
import CinematicMovie from './components/CinematicMovie';
import PresidencyPhase from './components/PresidencyPhase';

const MAX_TURNS = 20;
const INITIAL_ELECTION_DATA = {
  regionProgress: {},
  calledRegions: [],
  playerEV: 0,
  opponentEV: 0,
  finished: false,
  msg: '',
  results: null,
};

const defaultPlayer = {
  name: 'Candidate',
  party: 'LIBERAL',
  background: 'lawyer',
  stats: { charisma: 5, intelligence: 5, wealth: 5 },
  funds: 500000,
  stamina: 100,
  momentum: 80,
};

export default function App() {
  const [phase, setPhase] = useState('setup');
  const [presidencySubPhase, setPresidencySubPhase] = useState('movie');
  const [activePresidencyTab, setActivePresidencyTab] = useState('GLOBAL');

  const [turn, setTurn] = useState(1);
  const [player, setPlayer] = useState(defaultPlayer);
  const [opponent, setOpponent] = useState({ name: 'Sterling Blackwood', party: 'CONSERVATIVE' });
  const [regions, setRegions] = useState(INITIAL_REGIONS);
  const [playerSupport, setPlayerSupport] = useState({});
  const [opponentSupport, setOpponentSupport] = useState({});
  const [logs, setLogs] = useState([{ week: 0, text: 'Campaign initialized.' }]);
  const [modalEvent, setModalEvent] = useState(null);
  const [electionData, setElectionData] = useState(INITIAL_ELECTION_DATA);

  const [termNum, setTermNum] = useState(1);
  const [presidencyTurn, setPresidencyTurn] = useState(1);
  const [presidencyStats, setPresidencyStats] = useState({
    approval: 55,
    economy: 50,
    politicalCapital: 50,
  });
  const [researchPoints, setResearchPoints] = useState(0);
  const [militaryPower, setMilitaryPower] = useState(100);
  const [globalCountries, setGlobalCountries] = useState(INITIAL_COUNTRIES);
  const [unlockedTech, setUnlockedTech] = useState({});
  const [passedLaws, setPassedLaws] = useState([]);
  const [globalTension, setGlobalTension] = useState(15);
  const [activeOperation, setActiveOperation] = useState(null);
  const [presidencyLogs, setPresidencyLogs] = useState([
    { qtr: 1, text: 'Inauguration successful. The world is watching.' },
  ]);

  // Initialize support when entering campaign
  useEffect(() => {
    if (phase !== 'game' || Object.keys(playerSupport).length > 0) return;
    const initialP = {};
    const initialO = {};
    regions.forEach((r) => {
      let baseSupport = player.party === 'LIBERAL' ? 1 - r.bias : r.bias;
      if (player.party === 'INDEPENDENT') baseSupport = 0.4;
      const variance = Math.random() * 0.1 - 0.05;
      initialP[r.id] = Math.max(0.1, Math.min(0.9, baseSupport + variance + 0.05));
      initialO[r.id] = 1 - initialP[r.id];
    });
    setPlayerSupport(initialP);
    setOpponentSupport(initialO);
  }, [phase, player.party, regions]);

  // Compute election results when entering election phase
  useEffect(() => {
    if (phase !== 'election' || electionData.results) return;
    const results = {};
    regions.forEach((r) => {
      const pScore = playerSupport[r.id] ?? 0.5;
      const oScore = opponentSupport[r.id] ?? 0.5;
      const pPct = pScore / (pScore + oScore);
      results[r.id] = {
        winner: pPct > 0.5 ? 'PLAYER' : 'OPPONENT',
        playerVotes: Math.floor(r.population * pPct),
        opponentVotes: Math.floor(r.population * (1 - pPct)),
      };
    });
    setElectionData((prev) => ({
      ...prev,
      results,
      regionProgress: regions.reduce((acc, r) => ({ ...acc, [r.id]: 0 }), {}),
      msg: 'POLLS CLOSED. COUNTING VOTES LIVE...',
    }));
  }, [phase]);

  // Election night progress ticker
  useEffect(() => {
    if (phase !== 'election' || !electionData.results || electionData.finished) return;
    const timer = setInterval(() => {
      setElectionData((prev) => {
        if (prev.finished) return prev;
        let allFinished = true;
        const newProgress = { ...prev.regionProgress };
        const newCalled = [...prev.calledRegions];
        let newPlayerEV = prev.playerEV;
        let newOpponentEV = prev.opponentEV;
        let latestMsg = prev.msg;
        regions.forEach((r) => {
          if (newProgress[r.id] < 100) {
            allFinished = false;
            const jump = Math.random() * 4 + 1;
            const nextProg = Math.min(100, newProgress[r.id] + jump);
            if (nextProg === 100) {
              newCalled.push(r.id);
              const winner = prev.results[r.id].winner;
              if (winner === 'PLAYER') newPlayerEV += r.ev;
              else newOpponentEV += r.ev;
              latestMsg = `CALL: ${r.name} (${r.ev} EV) goes to ${winner === 'PLAYER' ? player.name : opponent.name}`;
            }
            newProgress[r.id] = nextProg;
          }
        });
        const isWin = newPlayerEV >= 270;
        const isLoss = newOpponentEV >= 270;
        if (allFinished) {
          latestMsg = isWin
            ? `${player.name.toUpperCase()} WINS THE ELECTION!`
            : `${opponent.name.toUpperCase()} WINS THE ELECTION!`;
        } else if ((isWin || isLoss) && prev.playerEV < 270 && prev.opponentEV < 270) {
          latestMsg = `MAJOR PROJECTION: ${isWin ? player.name.toUpperCase() : opponent.name.toUpperCase()} SECURES 270 EV!`;
        }
        return {
          ...prev,
          regionProgress: newProgress,
          calledRegions: newCalled,
          playerEV: newPlayerEV,
          opponentEV: newOpponentEV,
          finished: allFinished,
          msg: latestMsg,
        };
      });
    }, 600);
    return () => clearInterval(timer);
  }, [phase, electionData.results, electionData.finished, player.name, opponent.name, regions]);

  const addPresLog = useCallback((text) => {
    setPresidencyLogs((prev) => [{ qtr: presidencyTurn, text }, ...prev]);
  }, [presidencyTurn]);

  const advanceCampaignTurn = useCallback(() => {
    if (turn >= MAX_TURNS) {
      setPhase('election');
      return;
    }
    let newStamina = Math.min(100, player.stamina + 10 + player.stats.intelligence);
    let newMomentum = Math.max(0, player.momentum - 2);

    // Smarter AI: prefer swing states (close to 50%) or high-EV regions where opponent is barely winning
    const getOpponentSupport = (r) => opponentSupport[r.id] ?? 0.5;
    const swingOrWinnable = regions
      .map((r) => ({ r, oSup: getOpponentSupport(r), pSup: playerSupport[r.id] ?? 0.5 }))
      .filter(({ oSup, pSup }) => oSup > pSup && oSup < 0.6 && pSup > 0.4)
      .sort((a, b) => b.r.ev - a.r.ev);
    const targetList = swingOrWinnable.length ? swingOrWinnable : regions.map((r) => ({ r, oSup: getOpponentSupport(r), pSup: playerSupport[r.id] ?? 0.5 }));
    const target = targetList[0]?.r ?? regions[0];

    setOpponentSupport((prev) => ({ ...prev, [target.id]: Math.min(1, (prev[target.id] ?? 0.5) + 0.03) }));
    setPlayerSupport((prev) => ({ ...prev, [target.id]: Math.max(0, (prev[target.id] ?? 0.5) - 0.02) }));

    const stateSnapshot = {
      player: { ...player, stamina: newStamina, momentum: newMomentum },
      regions,
      playerSupport: { ...playerSupport, [target.id]: Math.max(0, (playerSupport[target.id] ?? 0.5) - 0.02) },
      opponentSupport: { ...opponentSupport, [target.id]: Math.min(1, (opponentSupport[target.id] ?? 0.5) + 0.03) },
    };

    // Random campaign event
    let eventLog = `Week ${turn} ended. Opponent campaigned in ${target.name}.`;
    for (const ev of CAMPAIGN_EVENTS) {
      if (Math.random() < ev.chance) {
        const effect = ev.effect(stateSnapshot);
        if (effect.funds != null) setPlayer((p) => ({ ...p, funds: effect.funds }));
        if (effect.momentum != null) newMomentum = Math.min(100, effect.momentum);
        if (effect.playerSupport) setPlayerSupport((prev) => ({ ...prev, ...effect.playerSupport }));
        if (effect.opponentSupport) setOpponentSupport((prev) => ({ ...prev, ...effect.opponentSupport }));
        eventLog = effect.log || eventLog;
        break;
      }
    }

    setPlayer((p) => ({ ...p, stamina: newStamina, momentum: newMomentum }));
    setTurn((t) => t + 1);
    setLogs((prev) => [{ week: turn, text: eventLog }, ...prev]);
  }, [
    turn,
    player,
    regions,
    playerSupport,
    opponentSupport,
  ]);

  const handleCampaignAction = useCallback(
    (type, targetRegionId = null) => {
      if (player.stamina < 10) {
        setModalEvent({ title: 'Exhausted', desc: 'You are too exhausted! End the week.' });
        return;
      }
      let cost = 0,
        staCost = 0,
        logMsg = '';
      switch (type) {
        case 'FUNDRAISE':
          staCost = 20;
          const gain = 100000 * player.stats.wealth + player.momentum * 1000;
          setPlayer((p) => ({ ...p, funds: p.funds + gain }));
          logMsg = `Held a gala. Raised ${formatMoney(gain)}.`;
          break;
        case 'RALLY':
          if (!targetRegionId) return;
          cost = 50000;
          staCost = 30;
          if (player.funds < cost) {
            setModalEvent({ title: 'Funds', desc: 'Insufficient funds!' });
            return;
          }
          setPlayerSupport((prev) => ({
            ...prev,
            [targetRegionId]: Math.min(1, (prev[targetRegionId] ?? 0.5) + 0.03 + player.stats.charisma * 0.005),
          }));
          setPlayer((p) => ({ ...p, funds: p.funds - cost, momentum: p.momentum + 5 }));
          logMsg = `Held a massive rally in ${regions.find((r) => r.id === targetRegionId).name}.`;
          break;
        case 'ADS':
          if (!targetRegionId) return;
          cost = 200000;
          staCost = 10;
          if (player.funds < cost) {
            setModalEvent({ title: 'Funds', desc: 'Insufficient funds!' });
            return;
          }
          setPlayerSupport((prev) => ({
            ...prev,
            [targetRegionId]: Math.min(1, (prev[targetRegionId] ?? 0.5) + 0.05),
          }));
          setPlayer((p) => ({ ...p, funds: p.funds - cost }));
          logMsg = `Launched TV ad campaign in ${regions.find((r) => r.id === targetRegionId).name}.`;
          break;
        default:
          break;
      }
      setPlayer((p) => ({ ...p, stamina: p.stamina - staCost }));
      setLogs((prev) => [{ week: turn, text: logMsg }, ...prev]);
    },
    [player, regions, turn]
  );

  const advancePresidencyTurn = useCallback(() => {
    if (presidencyTurn >= 16) {
      setTurn(1);
      setTermNum((t) => t + 1);
      setPlayerSupport({});
      setOpponentSupport({});
      setOpponent((prev) => ({ ...prev, name: `Challenger ${termNum + 1}` }));
      setElectionData(INITIAL_ELECTION_DATA);
      setPhase('game');
      return;
    }
    const rpGain = 10 + (unlockedTech.labs ? 25 : 0);
    const mpGain = 5 + (unlockedTech.academy ? 20 : 0);
    const pcGain = 10 + Math.floor(presidencyStats.approval / 10) + (unlockedTech.propaganda ? 10 : 0);
    const ecoMultiplier = 1 + (unlockedTech.economy ? 0.15 : 0);
    const taxRevenue = 1000000 + presidencyStats.economy * 25000 * ecoMultiplier;

    let tensionShift = 0;
    const newLogs = [];
    let mpDamage = 0,
      ecoDamage = 0,
      popDamage = 0;

    const newCountries = globalCountries.map((c) => {
      if (c.status === 'Annexed' || c.status === 'Allied') return c;
      let newDef = Math.min(c.maxDefense, c.defense + c.maxDefense * 0.05);
      if (c.status === 'Hostile' && Math.random() * 100 < c.threat + globalTension) {
        tensionShift += 2;
        const attackRoll = Math.random();
        if (attackRoll > 0.7) {
          newLogs.push(`WARNING: Cyber attack from ${c.name} disrupts financial sector!`);
          ecoDamage += 2;
        } else if (attackRoll > 0.4) {
          newLogs.push(`WARNING: Naval skirmish instigated by ${c.name}.`);
          mpDamage += 15;
        } else {
          newLogs.push(`${c.name} tests long-range missiles. Public anxiety rises.`);
          popDamage += 1;
          tensionShift += 5;
        }
      }
      return { ...c, defense: newDef };
    });

    setGlobalCountries(newCountries);
    setGlobalTension((t) => Math.min(100, Math.max(0, t + tensionShift - 1)));
    setResearchPoints((rp) => rp + rpGain);
    setMilitaryPower((mp) => Math.max(0, mp + mpGain - mpDamage));
    setPresidencyStats((s) => ({
      approval: Math.max(0, Math.min(100, s.approval - popDamage + (s.economy > 70 ? 1 : 0))),
      economy: Math.max(0, Math.min(100, s.economy - ecoDamage)),
      politicalCapital: s.politicalCapital + pcGain,
    }));
    setPlayer((p) => ({ ...p, funds: p.funds + taxRevenue }));
    if (newLogs.length > 0) newLogs.forEach((line) => addPresLog(line));
    else addPresLog(`Quarter ${presidencyTurn} ended peacefully. Economy yielded ${formatMoney(taxRevenue)}.`);
    setPresidencyTurn((t) => t + 1);
  }, [
    presidencyTurn,
    termNum,
    unlockedTech,
    presidencyStats,
    globalCountries,
    globalTension,
    addPresLog,
  ]);

  const buyTech = useCallback(
    (techId) => {
      const tech = TECH_TREE[techId];
      if (researchPoints >= tech.cost && !unlockedTech[techId]) {
        setResearchPoints((rp) => rp - tech.cost);
        setUnlockedTech((prev) => ({ ...prev, [techId]: true }));
        addPresLog(`Tech Unlocked: ${tech.name}`);
      }
    },
    [researchPoints, unlockedTech, addPresLog]
  );

  const passPolicy = useCallback(
    (policy) => {
      if (player.funds < policy.cost) {
        setModalEvent({ title: 'Budget Deficit', desc: 'Insufficient National Funds.' });
        return;
      }
      if (presidencyStats.politicalCapital < policy.pcCost) {
        setModalEvent({ title: 'Gridlock', desc: 'Not enough Political Capital to pass Congress.' });
        return;
      }
      setPlayer((p) => ({ ...p, funds: p.funds - policy.cost }));
      setPresidencyStats((s) => ({
        approval: Math.min(100, Math.max(0, s.approval + policy.effects.approval)),
        economy: Math.min(100, Math.max(0, s.economy + (policy.effects.economy || 0))),
        politicalCapital: s.politicalCapital - policy.pcCost,
      }));
      if (policy.effects.mp) setMilitaryPower((mp) => mp + policy.effects.mp);
      setPassedLaws((prev) => [...prev, policy.id]);
      addPresLog(`LEGISLATION PASSED: ${policy.name}`);
    },
    [player.funds, presidencyStats, addPresLog]
  );

  const initiateOperation = useCallback(
    (countryId, opType) => {
      const target = globalCountries.find((c) => c.id === countryId);
      let pCost = 0,
        mpCost = 0,
        pcCost = 0;
      const logSeq = [];

      if (opType === 'CYBER') {
        if (!unlockedTech.cyber) return;
        mpCost = 10;
        logSeq.push('Initiating Cyber Offensive...', 'Bypassing enemy firewalls...');
      } else if (opType === 'AIRSTRIKE') {
        mpCost = 25;
        logSeq.push('Scrambling strike fighters...', 'Approaching target airspace...');
      } else if (opType === 'INVASION') {
        mpCost = 75;
        logSeq.push('Deploying ground forces...', 'Heavy resistance at the border...');
      } else if (opType === 'SANCTIONS') {
        pCost = 1000000;
        pcCost = 15;
        logSeq.push('Drafting international trade embargo...');
      } else if (opType === 'DIPLOMACY') {
        pcCost = 25;
        pCost = 500000;
        logSeq.push('Opening secure diplomatic channels...');
      }

      if (player.funds < pCost || militaryPower < mpCost || presidencyStats.politicalCapital < pcCost) {
        setModalEvent({ title: 'Command Error', desc: 'Insufficient resources for this operation.' });
        return;
      }

      setPlayer((p) => ({ ...p, funds: p.funds - pCost }));
      setMilitaryPower((mp) => mp - mpCost);
      setPresidencyStats((s) => ({ ...s, politicalCapital: s.politicalCapital - pcCost }));
      setActiveOperation({
        countryId,
        step: 'processing',
        log: [logSeq[0]],
        type: opType,
        targetName: target.name,
      });

      const minDmg =
        opType === 'CYBER' ? 15 : opType === 'AIRSTRIKE' ? (unlockedTech.stealth ? 45 : 30) : opType === 'INVASION' ? 80 : 0;
      const maxDmg =
        opType === 'CYBER' ? 30 : opType === 'AIRSTRIKE' ? (unlockedTech.stealth ? 90 : 60) : opType === 'INVASION' ? 150 : 0;

      setTimeout(() => {
        setActiveOperation((prev) => ({ ...prev, log: [...prev.log, logSeq[1] || 'Executing...'] }));
        setTimeout(() => {
          let resultLog = '';
          if (opType === 'CYBER' || opType === 'AIRSTRIKE' || opType === 'INVASION') {
            const dmgDealt = Math.floor(Math.random() * (maxDmg - minDmg) + minDmg);
            const newDef = Math.max(0, target.defense - dmgDealt);
            const newStatus = newDef === 0 ? 'Annexed' : 'Hostile';
            if (newDef === 0) {
              resultLog = `CRITICAL HIT: ${target.name} defenses shattered. Region secured.`;
              setPresidencyStats((s) => ({ ...s, approval: Math.min(100, s.approval + 10) }));
            } else {
              resultLog = `Strike successful. Enemy defenses degraded by ${dmgDealt}.`;
            }
            if (newStatus !== 'Annexed' && opType !== 'CYBER') {
              const enemyDmg = Math.floor(Math.random() * (target.threat / 2));
              setMilitaryPower((mp) => Math.max(0, mp - enemyDmg));
              resultLog += ` Enemy retaliates, causing ${enemyDmg} MP loss!`;
              if (opType === 'INVASION' && Math.random() > 0.5) {
                setPresidencyStats((s) => ({ ...s, approval: Math.max(0, s.approval - 5) }));
                resultLog += ' High casualties are hurting domestic approval.';
              }
            }
            setGlobalCountries((prev) =>
              prev.map((c) => (c.id === countryId ? { ...c, defense: newDef, status: newStatus } : c))
            );
            setGlobalTension((t) => Math.min(100, t + (opType === 'INVASION' ? 20 : 5)));
          } else if (opType === 'SANCTIONS') {
            const defReduction = target.maxDefense * 0.15;
            setGlobalCountries((prev) =>
              prev.map((c) =>
                c.id === countryId
                  ? {
                      ...c,
                      maxDefense: Math.floor(c.maxDefense - defReduction),
                      defense: Math.floor(Math.min(c.defense, c.maxDefense - defReduction)),
                      status: 'Hostile',
                    }
                  : c
              )
            );
            resultLog = `Sanctions active. ${target.name}'s military-industrial capacity severely crippled.`;
          } else if (opType === 'DIPLOMACY') {
            if (Math.random() > 0.4) {
              setGlobalCountries((prev) =>
                prev.map((c) =>
                  c.id === countryId ? { ...c, status: 'Neutral', threat: Math.floor(c.threat / 2) } : c
                )
              );
              setGlobalTension((t) => Math.max(0, t - 15));
              resultLog = `Diplomatic breakthrough! ${target.name} agrees to a ceasefire.`;
            } else {
              resultLog = `Diplomatic talks broke down. ${target.name} refuses to negotiate.`;
            }
          }
          addPresLog(`[OP: ${opType}] Target: ${target.name}. ${resultLog}`);
          setActiveOperation((prev) => ({ ...prev, step: 'result', log: [...prev.log, resultLog] }));
        }, 1500);
      }, 1000);
    },
    [
      globalCountries,
      unlockedTech,
      player.funds,
      militaryPower,
      presidencyStats.politicalCapital,
      addPresLog,
    ]
  );

  const handleSaveGame = useCallback(() => {
    const ok = saveGameUtil({
      phase,
      presidencySubPhase,
      activePresidencyTab,
      turn,
      player,
      opponent,
      regions,
      playerSupport,
      opponentSupport,
      logs,
      electionData,
      termNum,
      presidencyTurn,
      presidencyStats,
      researchPoints,
      militaryPower,
      globalCountries,
      unlockedTech,
      passedLaws,
      globalTension,
      presidencyLogs,
    });
    setModalEvent(ok ? { title: 'Saved', desc: 'Game saved. You can load it from the main menu.' } : { title: 'Error', desc: 'Could not save game.' });
    if (phase === 'presidency') setTimeout(() => setModalEvent(null), 1500);
  }, [
    phase,
    presidencySubPhase,
    activePresidencyTab,
    turn,
    player,
    opponent,
    regions,
    playerSupport,
    opponentSupport,
    logs,
    electionData,
    termNum,
    presidencyTurn,
    presidencyStats,
    researchPoints,
    militaryPower,
    globalCountries,
    unlockedTech,
    passedLaws,
    globalTension,
    presidencyLogs,
  ]);

  const handleLoadGame = useCallback(() => {
    const saved = loadGameUtil();
    if (!saved) {
      setModalEvent({ title: 'No Save', desc: 'No saved game found.' });
      return;
    }
    setPhase(saved.phase ?? 'setup');
    setPresidencySubPhase(saved.presidencySubPhase ?? 'movie');
    setActivePresidencyTab(saved.activePresidencyTab ?? 'GLOBAL');
    setTurn(saved.turn ?? 1);
    setPlayer(saved.player ?? defaultPlayer);
    setOpponent(saved.opponent ?? { name: 'Sterling Blackwood', party: 'CONSERVATIVE' });
    setRegions(saved.regions ?? INITIAL_REGIONS);
    setPlayerSupport(saved.playerSupport ?? {});
    setOpponentSupport(saved.opponentSupport ?? {});
    setLogs(saved.logs ?? []);
    setElectionData(saved.electionData ?? INITIAL_ELECTION_DATA);
    setTermNum(saved.termNum ?? 1);
    setPresidencyTurn(saved.presidencyTurn ?? 1);
    setPresidencyStats(saved.presidencyStats ?? { approval: 55, economy: 50, politicalCapital: 50 });
    setResearchPoints(saved.researchPoints ?? 0);
    setMilitaryPower(saved.militaryPower ?? 100);
    setGlobalCountries(saved.globalCountries ?? INITIAL_COUNTRIES);
    setUnlockedTech(saved.unlockedTech ?? {});
    setPassedLaws(saved.passedLaws ?? []);
    setGlobalTension(saved.globalTension ?? 15);
    setPresidencyLogs(saved.presidencyLogs ?? []);
  }, []);

  const handleRestart = useCallback(() => window.location.reload(), []);

  if (phase === 'setup') {
    return (
      <SetupPhase
        player={player}
        setPlayer={setPlayer}
        opponent={opponent}
        setOpponent={setOpponent}
        onLaunch={() => setPhase('game')}
        onLoadGame={handleLoadGame}
        modalEvent={modalEvent}
        setModalEvent={setModalEvent}
      />
    );
  }

  if (phase === 'game') {
    return (
      <CampaignPhase
        player={player}
        opponent={opponent}
        regions={regions}
        playerSupport={playerSupport}
        opponentSupport={opponentSupport}
        logs={logs}
        turn={turn}
        maxTurns={MAX_TURNS}
        modalEvent={modalEvent}
        setModalEvent={setModalEvent}
        onCampaignAction={handleCampaignAction}
        onAdvanceTurn={advanceCampaignTurn}
        onSaveGame={handleSaveGame}
      />
    );
  }

  if (phase === 'election') {
    return (
      <ElectionPhase
        player={player}
        opponent={opponent}
        regions={regions}
        electionData={electionData}
        onAssumePresidency={() => {
          setPhase('presidency');
          setPresidencySubPhase('movie');
        }}
        onRestart={handleRestart}
      />
    );
  }

  if (phase === 'presidency') {
    if (presidencySubPhase === 'movie') {
      return (
        <CinematicMovie
          onComplete={() => setPresidencySubPhase('dash')}
          playerName={player.name}
          termNum={termNum}
        />
      );
    }
    return (
      <PresidencyPhase
        player={player}
        termNum={termNum}
        presidencyTurn={presidencyTurn}
        presidencyStats={presidencyStats}
        researchPoints={researchPoints}
        militaryPower={militaryPower}
        globalCountries={globalCountries}
        globalTension={globalTension}
        unlockedTech={unlockedTech}
        passedLaws={passedLaws}
        presidencyLogs={presidencyLogs}
        modalEvent={modalEvent}
        setModalEvent={setModalEvent}
        activeOperation={activeOperation}
        setActiveOperation={setActiveOperation}
        activePresidencyTab={activePresidencyTab}
        setActivePresidencyTab={setActivePresidencyTab}
        onAdvancePresidencyTurn={advancePresidencyTurn}
        onPassPolicy={passPolicy}
        onBuyTech={buyTech}
        onInitiateOperation={initiateOperation}
      />
    );
  }

  return null;
}
