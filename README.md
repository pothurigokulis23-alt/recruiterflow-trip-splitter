# Trip Splitter

A two-page React application for recording shared Goa trip expenses and calculating member balances.

## Run locally

Use Node.js 22 (or a compatible modern Node version).

```sh
npm install
npm run dev
```

Quality checks: `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.

## Decisions

1. **Integer money:** amounts and exact shares are stored in paise. Percentage inputs are converted to integer basis points for calculations. Equal and percentage splits use largest-remainder allocation: floor each share, then assign leftover paise by descending fractional remainder, breaking ties by ascending member ID. This preserves the original amount exactly.
2. **State boundaries:** Redux Toolkit owns members and expenses. Form drafts and category filters are local component state because other pages do not need them. Balances are derived rather than stored, preventing stale totals.
3. **Persistence and validation:** a store subscription writes expenses to localStorage outside components. Startup validates stored data and falls back to the provided sample when it cannot be read. Plain TypeScript functions handle validation and money calculations independently of React. Empty exact/percentage inputs represent zero.

## Status and next steps

All requested features have been implemented in source. Dependency installation and the automated checks could not be executed in the generation environment because npm registry access was unavailable; run the checks locally before submission. With another day, I would add more integration tests for storage recovery, filtering, deletion and keyboard navigation, and a visible warning when browser storage is unavailable.

## AI usage

ChatGPT generated the initial implementation, tests and documentation from the assignment specification. Before submission I will review the code, run the checks locally and practice explaining the implementation and making changes independently.
