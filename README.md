# Predictive Electoral Analytics

**Electoral Intelligence Panel** — a single-page **React (Vite)** dashboard that compares **2–4 political candidates** side by side and estimates each candidate’s **Probability of Win (PoW)** with a transparent, weighted scoring model. Everything runs in the browser: **no backend, no database**. Adjust factor scores with sliders and see PoW update in real time, alongside a comparison matrix and bar chart.

This is an **interactive analytical sandbox** for teaching and prototyping: scores are user-defined (or defaulted). PoW here is a **normalized score from the model**, not a forecast from real polls or historical data. It is useful for **structured comparison and scenario analysis**, not for claiming real-world win probabilities.

## Features

- **2–4 candidates** — add or remove candidates (minimum 2, maximum 4).
- **Six weighted factors** (each scored 0–10 on sliders):
  - Incumbency (15%)
  - Party Strength (20%)
  - Past Work / Development (20%)
  - Personal Base (15%)
  - Religious/Caste Base (15%)
  - Digital Sentiment (15%)
- **PoW (0–100%)** — weighted sum of factor scores, normalized to a percentage (the UI may show PoW rounded to one decimal place).
- **Predicted winner** — candidate with the highest PoW; the header treats this as a **confidence-style percentage within this model**, not a real-world certainty.
- **Insights** — simple “strong / weak” labels when a candidate leads or trails others by a clear margin on a factor (gap ≥2 on the 0–10 scale; up to two labels per candidate).
- **Comparison matrix** — side-by-side table with per-factor highlighting (best / weakest in the race).
- **Bar chart** — PoW comparison via [Recharts](https://recharts.org/) (animation, distinct colors; winner’s bar emphasized).

## Tech stack

| Layer    | Choice                          |
| -------- | ------------------------------- |
| UI       | React 19                        |
| Build    | Vite 8                          |
| Charts   | Recharts 3                      |
| Linting  | ESLint 9 (flat config)          |

State and derived scores use **useState** / **useMemo**. Styling is **plain CSS** (`src/index.css`, `src/App.css`) in a dark dashboard layout.

## Scoring model

For each candidate, each factor \(f_i\) is clamped to \([0, 10]\). Weights \(w_i\) sum to 1. The raw score is:

\[
\text{raw} = \sum_i w_i \cdot f_i
\]

The maximum raw score is 10 (all factors at 10). **PoW** is reported as a percentage:

\[
\text{PoW} = \text{raw} \times 10
\]

So PoW ranges from **0%** to **100%**.

Equivalent expanded form (same weights as in the app):

```
raw =
  incumbency      × 0.15
+ partyStrength   × 0.20
+ pastWork        × 0.20
+ personalBase    × 0.15
+ casteBase       × 0.15
+ sentiment       × 0.15
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended for tooling compatibility)

## Getting started

Clone or open the project, then:

```bash
npm install
npm run dev
```

Open the URL Vite prints (often `http://localhost:5173` or `http://127.0.0.1:5173`).

If your environment errors when Vite tries to list network interfaces, bind explicitly to localhost:

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

Production build and preview:

```bash
npm run build
npm run preview
```

### Scripts

| Command           | Description                 |
| ----------------- | --------------------------- |
| `npm run dev`     | Start dev server with HMR   |
| `npm run build`   | Production build to `dist/` |
| `npm run preview` | Serve the production build  |
| `npm run lint`    | Run ESLint                  |

## Project structure

```
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx              # State, scoring, layout
    ├── App.css
    └── components/
        ├── CandidateCard.jsx    # Name, party, sliders, PoW, insights
        ├── ComparisonTable.jsx  # Factor matrix
        └── ChartView.jsx        # PoW bar chart
```

## Customization

- **Weights and factor labels** — edit the `FACTORS` array in `src/App.jsx`.
- **Default candidate values** — adjust `makeCandidate()` in the same file.
- **Insight thresholds** — the “strong / weak” logic uses a gap of ≥2 points on the 0–10 scale between adjacent ranks; change those checks in `App.jsx` if you want sharper or softer messaging.

## Design goals

- **Clean, analytics-style** dark UI (sidebar + main panels)
- **Immediate feedback** when sliders or inputs change
- **Transparent math** so readers can see *why* one candidate ranks higher

## Disclaimer

Outputs are **illustrative** and depend entirely on the scores you enter. This tool is not a substitute for rigorous polling, ground reporting, or constituency-specific data. Use it for structuring hypotheses and discussions, not as an official forecast.

## License

This project is private (`"private": true` in `package.json`). Add a license file if you intend to distribute it. You may still use and adapt it for learning or internal prototyping under your own terms.
