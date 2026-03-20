/**
 * Path to Power – Helpers
 */

export function formatMoney(amount) {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1_000) return `$${(amount / 1_000).toFixed(1)}K`;
  return `$${amount}`;
}

export function calculatePolls(regions, playerSupport, opponentSupport) {
  let playerEV = 0;
  let opponentEV = 0;
  let totalPop = 0;
  let playerPop = 0;

  regions.forEach((r) => {
    const pScore = playerSupport[r.id] ?? 0.5;
    const oScore = opponentSupport[r.id] ?? 0.5;
    const pPct = pScore / (pScore + oScore);

    if (pPct > 0.5) playerEV += r.ev;
    else opponentEV += r.ev;

    totalPop += r.population;
    playerPop += r.population * pPct;
  });

  return { playerEV, opponentEV, nationalPolling: (playerPop / totalPop) * 100 };
}

const SAVE_KEY = 'path-to-power-save';

export function saveGame(state) {
  try {
    const payload = {
      phase: state.phase,
      presidencySubPhase: state.presidencySubPhase,
      activePresidencyTab: state.activePresidencyTab,
      turn: state.turn,
      player: state.player,
      opponent: state.opponent,
      regions: state.regions,
      playerSupport: state.playerSupport,
      opponentSupport: state.opponentSupport,
      logs: state.logs,
      electionData: state.electionData,
      termNum: state.termNum,
      presidencyTurn: state.presidencyTurn,
      presidencyStats: state.presidencyStats,
      researchPoints: state.researchPoints,
      militaryPower: state.militaryPower,
      globalCountries: state.globalCountries,
      unlockedTech: state.unlockedTech,
      passedLaws: state.passedLaws,
      globalTension: state.globalTension,
      presidencyLogs: state.presidencyLogs,
      savedAt: Date.now(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch (e) {
    return false;
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function hasSavedGame() {
  return !!localStorage.getItem(SAVE_KEY);
}
