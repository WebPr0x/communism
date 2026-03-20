/**
 * Path to Power – Constants & Data
 */

export const PARTIES = {
  LIBERAL: { name: 'Progressive Party', color: 'bg-blue-600', text: 'text-blue-600', border: 'border-blue-600' },
  CONSERVATIVE: { name: 'Nationalist Party', color: 'bg-red-600', text: 'text-red-600', border: 'border-red-600' },
  INDEPENDENT: { name: 'Independent', color: 'bg-yellow-500', text: 'text-yellow-500', border: 'border-yellow-500' },
};

export const BACKGROUNDS = [
  { id: 'lawyer', name: 'Civil Rights Lawyer', desc: 'High starting momentum and charisma focus.', icon: 'Users', startMomentum: 80, startFunds: 500000 },
  { id: 'business', name: 'Business Tycoon', desc: 'Massive campaign war chest.', icon: 'Briefcase', startMomentum: 30, startFunds: 3000000 },
  { id: 'veteran', name: 'Decorated Veteran', desc: 'Extra stamina and handles crises well.', icon: 'Shield', startMomentum: 60, startFunds: 800000 },
];

export const INITIAL_REGIONS = [
  { id: 1, name: 'Northumbria', ev: 65, bias: 0.4, population: 12000000, keyIssue: 'Economy' },
  { id: 2, name: 'South Reach', ev: 55, bias: 0.7, population: 15000000, keyIssue: 'Immigration' },
  { id: 3, name: 'West Coast', ev: 75, bias: 0.2, population: 18000000, keyIssue: 'Environment' },
  { id: 4, name: 'Heartland', ev: 50, bias: 0.8, population: 8000000, keyIssue: 'Economy' },
  { id: 5, name: 'Metroplex', ev: 60, bias: 0.45, population: 16000000, keyIssue: 'Healthcare' },
  { id: 6, name: 'Industrial Belt', ev: 55, bias: 0.55, population: 10000000, keyIssue: 'Economy' },
  { id: 7, name: 'Sun Valley', ev: 45, bias: 0.6, population: 7000000, keyIssue: 'Immigration' },
  { id: 8, name: 'Green Expanse', ev: 40, bias: 0.3, population: 5000000, keyIssue: 'Environment' },
  { id: 9, name: 'Capitol District', ev: 65, bias: 0.5, population: 4000000, keyIssue: 'Healthcare' },
  { id: 10, name: 'Frontier', ev: 28, bias: 0.75, population: 3000000, keyIssue: 'Immigration' },
];

export const MAP_REGIONS = {
  8: { points: '20,20 250,10 220,200 10,180', cx: 125, cy: 100 },
  1: { points: '250,10 550,30 520,180 220,200', cx: 385, cy: 105 },
  9: { points: '550,30 780,20 790,160 520,180', cx: 660, cy: 95 },
  3: { points: '10,180 220,200 260,340 30,350', cx: 130, cy: 265 },
  4: { points: '220,200 520,180 500,270 480,360 260,340', cx: 396, cy: 270 },
  6: { points: '520,180 790,160 780,250 500,270', cx: 660, cy: 210 },
  5: { points: '500,270 780,250 770,340 480,360', cx: 640, cy: 315 },
  7: { points: '30,350 260,340 240,490 15,480', cx: 136, cy: 415 },
  2: { points: '260,340 480,360 530,470 240,490', cx: 377, cy: 415 },
  10: { points: '480,360 770,340 790,480 530,470', cx: 642, cy: 412 },
};

export const INITIAL_COUNTRIES = [
  { id: 1, name: 'Borealia', maxDefense: 100, defense: 100, status: 'Neutral', threat: 10, gdp: 500 },
  { id: 2, name: 'Desertia', maxDefense: 250, defense: 250, status: 'Neutral', threat: 30, gdp: 1200 },
  { id: 3, name: 'Oceanic Pact', maxDefense: 400, defense: 400, status: 'Hostile', threat: 60, gdp: 2000 },
  { id: 4, name: 'Iron Empire', maxDefense: 1000, defense: 1000, status: 'Hostile', threat: 90, gdp: 5000 },
];

export const TECH_TREE = {
  labs: { id: 'labs', name: 'Advanced AI Labs', cost: 50, desc: '+25 Research/Qtr', icon: 'FlaskConical' },
  economy: { id: 'economy', name: 'Algorithmic Trading', cost: 100, desc: '+15% Economy Growth', icon: 'TrendingUp' },
  cyber: { id: 'cyber', name: 'Offensive Cyber Warfare', cost: 150, desc: 'Unlocks Cyber Attacks', icon: 'Cpu' },
  academy: { id: 'academy', name: 'Elite War College', cost: 150, desc: '+20 Military Power/Qtr', icon: 'Shield' },
  stealth: { id: 'stealth', name: 'Next-Gen Stealth', cost: 300, desc: '+50% Airstrike Effectiveness', icon: 'Satellite' },
  propaganda: { id: 'propaganda', name: 'Global Media Network', cost: 250, desc: '+10 Political Capital/Qtr', icon: 'Megaphone' },
};

export const DOMESTIC_POLICIES = [
  { id: 'healthcare', name: 'Universal Healthcare Bill', type: 'Social', cost: 5000000, pcCost: 50, effects: { approval: 15, economy: -5 }, desc: 'Massive boost to approval, minor strain on the economy.' },
  { id: 'tax_cut', name: 'Corporate Tax Breaks', type: 'Economy', cost: 1000000, pcCost: 30, effects: { approval: -5, economy: 20 }, desc: 'Spurs economic growth significantly, but angers the working class.' },
  { id: 'infrastructure', name: 'National Infrastructure Act', type: 'Economy', cost: 3000000, pcCost: 40, effects: { approval: 5, economy: 10 }, desc: 'Rebuilds roads and bridges. Solid economic and approval gains.' },
  { id: 'education', name: 'Free College Initiative', type: 'Social', cost: 4000000, pcCost: 45, effects: { approval: 10, economy: -2 }, desc: 'Highly popular with youth voters.' },
  { id: 'military_industrial', name: 'Defense Budget Surge', type: 'Defense', cost: 2000000, pcCost: 20, effects: { mp: 100, economy: 5, approval: -5 }, desc: 'Massive influx of military power at the cost of public approval.' },
];

/** Random campaign events that can fire when ending a week */
export const CAMPAIGN_EVENTS = [
  {
    id: 'endorsement',
    title: 'Major Endorsement',
    desc: 'A popular figure has endorsed your campaign!',
    chance: 0.12,
    effect: (state) => ({ momentum: (state.player?.momentum ?? 0) + 12, log: 'A major endorsement boosted morale nationwide.' }),
  },
  {
    id: 'gaffe',
    title: 'Campaign Gaffe',
    desc: 'A slip of the tongue went viral.',
    chance: 0.1,
    effect: (state) => {
      const regionIds = state.regions?.map((r) => r.id) ?? [];
      const target = regionIds[Math.floor(Math.random() * regionIds.length)];
      return {
        playerSupport: { [target]: Math.max(0.05, (state.playerSupport?.[target] ?? 0.5) - 0.04) },
        opponentSupport: { [target]: Math.min(0.95, (state.opponentSupport?.[target] ?? 0.5) + 0.04) },
        log: 'A gaffe hurt you in one region. Damage control is underway.',
      };
    },
  },
  {
    id: 'scandal_opponent',
    title: 'Opponent Scandal',
    desc: 'Your opponent is facing a scandal. Voters are shifting.',
    chance: 0.08,
    effect: (state) => {
      const regionIds = state.regions?.map((r) => r.id) ?? [];
      const target = regionIds[Math.floor(Math.random() * regionIds.length)];
      return {
        playerSupport: { [target]: Math.min(0.95, (state.playerSupport?.[target] ?? 0.5) + 0.05) },
        opponentSupport: { [target]: Math.max(0.05, (state.opponentSupport?.[target] ?? 0.5) - 0.05) },
        log: 'Opponent scandal: your numbers improved in one swing region.',
      };
    },
  },
  {
    id: 'fundraiser_boom',
    title: 'Fundraiser Success',
    desc: 'A surprise donor matched contributions this week.',
    chance: 0.09,
    effect: (state) => ({ funds: (state.player?.funds ?? 0) + 250000, log: 'Matching donor doubled your haul. War chest grew.' }),
  },
  {
    id: 'debate_win',
    title: 'Debate Victory',
    desc: 'Pundits say you won the debate. Polls are moving.',
    chance: 0.07,
    effect: (state) => ({
      momentum: (state.player?.momentum ?? 0) + 8,
      playerSupport: state.regions?.reduce((acc, r) => ({ ...acc, [r.id]: Math.min(0.92, (state.playerSupport?.[r.id] ?? 0.5) + 0.01) }), {}),
      log: 'Debate victory gave a small bump in every region.',
    }),
  },
];
