# Predictive Electoral Analytics Dashboard

A **React (Vite)** frontend that compares **2–4 political candidates** side by side and estimates each candidate’s **Probability of Win (PoW)** using a **multi-factor weighted scoring model**. Everything runs in the browser: **no backend, no database**.

---

## What this project is

This is an **electoral analytics-style dashboard** for teaching and prototyping how weighted factors can be combined into a single comparable score. You enter names, party labels, and numeric ratings (0–10) for several influence factors; the app **recalculates PoW instantly** as you move sliders or edit text.

**Important:** PoW here is a **normalized score from the model**, not a forecast from real polls or historical election data. It is useful for **structured comparison and scenario analysis**, not for claiming real-world win probabilities.

---

## How it works

### 1. Candidate data

Each candidate has:

| Field | Description |
|--------|-------------|
| Name | Display name |
| Party | Party label |
| Incumbency | 0–10 |
| Party strength | 0–10 |
| Past work / development | 0–10 |
| Personal base | 0–10 |
| Religious/caste base | 0–10 |
| Digital sentiment | 0–10 |

You can **add** candidates (up to **4**) or **remove** them (minimum **2**).

### 2. Weighted scoring model

For each candidate, a **raw score** is computed (each factor is clamped to 0–10):

```
raw =
  incumbency      × 0.15
+ partyStrength   × 0.20
+ pastWork        × 0.20
+ personalBase    × 0.15
+ casteBase       × 0.15
+ sentiment       × 0.15
```

Because every weight sums to **1.0** and each input is at most **10**, the maximum possible `raw` is **10**.

**Probability of Win (PoW)** is that raw score expressed on a **0–100** scale:

```
PoW (%) = raw × 10
```

The UI may show PoW rounded to **one decimal place**.

### 3. Winner prediction

The candidate with the **highest PoW** is treated as the **predicted winner**. The header shows their name and PoW as a **confidence-style percentage** (again: confidence **in this model**, not in real-world outcomes).

### 4. Comparison matrix

A table lists each **factor** and each candidate’s **0–10** value, plus a **final PoW** row. Cells are **color-hinted** per factor (who is strongest / weakest on that row).

### 5. Chart

A **bar chart** (Recharts) compares PoW across candidates with **animation** and **distinct colors**; the winner’s bar is visually emphasized.

### 6. Smart labels

For each factor, if someone leads the pack by **at least 2 points** over the next-best, they may get a **“Strong in …”** pill; if someone trails by **at least 2** from the next-worst, they may get **“Weak in …”**. Up to **two** such labels per candidate are shown.

---

## Tech stack

- **React 19** + **Vite**
- **useState** / **useMemo** for state and derived scores
- **Recharts** for the bar chart
- **Plain CSS** (`src/index.css`, `src/App.css`) — dark dashboard layout

---

## Project structure

```
src/
  App.jsx                 # Layout, candidate state, PoW + winner logic
  App.css                 # Dashboard styling
  index.css               # Global theme / reset
  main.jsx                # React entry
  components/
    CandidateCard.jsx     # Per-candidate form + sliders + insights
    ComparisonTable.jsx   # Factor × candidate matrix + PoW row
    ChartView.jsx         # PoW bar chart
```

---

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

If your environment errors when Vite tries to list network interfaces, bind explicitly to localhost:

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

Then open the URL Vite prints (often **http://127.0.0.1:5173/**).

Production build:

```bash
npm run build
npm run preview
```

---

## Design goals

- **Clean, analytics-style** dark UI (sidebar + main panels)
- **Immediate feedback** when sliders or inputs change
- **Transparent math** so stakeholders can see *why* one candidate ranks higher

---

## License

This is a demo / educational project. Use and adapt as you like for learning or internal prototyping.
