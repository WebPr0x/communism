# Path to Power

A political campaign and presidency simulator: run for office, win the election, then manage domestic policy and global operations.

## Run the game

1. Install dependencies (requires [Node.js](https://nodejs.org/)):
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open the URL shown in the terminal (e.g. `http://localhost:5173`).

## What’s included

- **Setup** – Name, party, and background; **Load Game** if you have a save.
- **Campaign** – Spend funds and stamina on rallies, ads, and fundraisers; compete for electoral votes across 10 regions. Each region shows its **key issue** (Economy, Healthcare, etc.).
- **Random events** – Endorsements, gaffes, opponent scandals, fundraiser booms, and debate wins can fire when you “End Week.”
- **Smarter opponent** – The AI focuses on swing states and high-EV regions where the race is close.
- **Save / Load** – Use **Save** during the campaign (or presidency) and **Load Game** on the main menu to continue later.
- **Election night** – Live map and EV counter.
- **Presidency** – War Room (diplomacy, sanctions, cyber, airstrikes, invasions), Domestic (pass bills), R&D (unlock tech). After 16 quarters, you run for re-election.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` – Main state and game logic
- `src/constants.js` – Parties, regions, countries, tech, policies, campaign events
- `src/utils.js` – formatMoney, calculatePolls, save/load helpers
- `src/components/` – SetupPhase, CampaignPhase, ElectionPhase, PresidencyPhase, ProgressBar, CinematicMovie
