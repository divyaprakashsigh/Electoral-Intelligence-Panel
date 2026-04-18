import { useMemo, useState } from 'react'
import CandidateCard from './components/CandidateCard.jsx'
import ComparisonTable from './components/ComparisonTable.jsx'
import ChartView from './components/ChartView.jsx'
import './App.css'

const FACTORS = [
  { key: 'incumbency', label: 'Incumbency', weight: 0.15 },
  { key: 'partyStrength', label: 'Party Strength', weight: 0.2 },
  { key: 'pastWork', label: 'Past Work / Development', weight: 0.2 },
  { key: 'personalBase', label: 'Personal Base', weight: 0.15 },
  { key: 'casteBase', label: 'Religious/Caste Base', weight: 0.15 },
  { key: 'sentiment', label: 'Digital Sentiment', weight: 0.15 },
]

function clamp01to10(n) {
  const x = Number.isFinite(n) ? n : 0
  return Math.max(0, Math.min(10, x))
}

function scoreToPowPercent(candidate) {
  const raw =
    clamp01to10(candidate.incumbency) * 0.15 +
    clamp01to10(candidate.partyStrength) * 0.2 +
    clamp01to10(candidate.pastWork) * 0.2 +
    clamp01to10(candidate.personalBase) * 0.15 +
    clamp01to10(candidate.casteBase) * 0.15 +
    clamp01to10(candidate.sentiment) * 0.15

  // Max raw score is 10. Normalize to 0–100.
  const pct = raw * 10
  return Math.round(pct * 10) / 10
}

function makeCandidate(id, name, party) {
  return {
    id,
    name,
    party,
    incumbency: 5,
    partyStrength: 6,
    pastWork: 5,
    personalBase: 5,
    casteBase: 5,
    sentiment: 5,
  }
}

function App() {
  const [candidates, setCandidates] = useState(() => [
    makeCandidate('cand_a', 'Candidate A', 'Party Alpha'),
    makeCandidate('cand_b', 'Candidate B', 'Party Beta'),
  ])

  const enriched = useMemo(() => {
    const withPow = candidates.map((c) => ({ ...c, pow: scoreToPowPercent(c) }))
    const winner = withPow.reduce(
      (best, c) => (c.pow > best.pow ? c : best),
      withPow[0],
    )
    return { withPow, winner }
  }, [candidates])

  const insightsById = useMemo(() => {
    const byId = Object.fromEntries(candidates.map((c) => [c.id, []]))

    for (const f of FACTORS) {
      const ranked = [...candidates]
        .map((c) => ({ id: c.id, v: clamp01to10(c[f.key]) }))
        .sort((a, b) => b.v - a.v)

      if (ranked.length < 2) continue
      const top = ranked[0]
      const second = ranked[1]
      const bottom = ranked[ranked.length - 1]
      const secondBottom = ranked[ranked.length - 2]

      if (top.v - second.v >= 2) byId[top.id].push(`Strong in ${f.label}`)
      if (secondBottom.v - bottom.v >= 2) byId[bottom.id].push(`Weak in ${f.label}`)
    }

    for (const c of candidates) byId[c.id] = byId[c.id].slice(0, 2)
    return byId
  }, [candidates])

  function updateCandidate(id, patch) {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    )
  }

  function addCandidate() {
    setCandidates((prev) => {
      if (prev.length >= 4) return prev
      const nextIndex = prev.length + 1
      return [
        ...prev,
        makeCandidate(`cand_${Date.now()}`, `Candidate ${nextIndex}`, `Party ${nextIndex}`),
      ]
    })
  }

  function removeCandidate(id) {
    setCandidates((prev) => {
      if (prev.length <= 2) return prev
      return prev.filter((c) => c.id !== id)
    })
  }

  const canAdd = candidates.length < 4
  const canRemove = candidates.length > 2

  return (
    <div className="pea-app">
      <aside className="pea-sidebar">
        <div className="pea-sidebar__brand">
          <div className="pea-badge">PEA</div>
          <div>
            <div className="pea-title">Electoral Intelligence Panel</div>
            <div className="pea-subtitle">Predictive Electoral Analytics Dashboard</div>
          </div>
        </div>

        <button className="pea-btn pea-btn--primary" onClick={addCandidate} disabled={!canAdd}>
          + Add Candidate
        </button>

        <div className="pea-hint">
          Use sliders to score each factor (0–10). The weighted model updates PoW in real-time.
        </div>

        <div className="pea-model">
          <div className="pea-model__header">Weighted model</div>
          <div className="pea-model__rows">
            {FACTORS.map((f) => (
              <div key={f.key} className="pea-model__row">
                <span className="pea-model__label">{f.label}</span>
                <span className="pea-model__weight">{Math.round(f.weight * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="pea-main">
        <header className="pea-header">
          <div>
            <div className="pea-header__kicker">Comparative outlook</div>
            <div className="pea-header__title">Candidate Probability of Win (PoW)</div>
          </div>

          <div className="pea-winner">
            <div className="pea-winner__label">Predicted Winner</div>
            <div className="pea-winner__name">{enriched.winner?.name ?? '—'}</div>
            <div className="pea-winner__pow">
              Confidence: <span>{(enriched.winner?.pow ?? 0).toFixed(1)}%</span>
            </div>
          </div>
        </header>

        <section className="pea-grid">
          {enriched.withPow.map((c) => (
            <CandidateCard
              key={c.id}
              candidate={c}
              factors={FACTORS}
              isWinner={c.id === enriched.winner?.id}
              canRemove={canRemove}
              insights={insightsById[c.id] ?? []}
              onChange={(patch) => updateCandidate(c.id, patch)}
              onRemove={() => removeCandidate(c.id)}
            />
          ))}
        </section>

        <section className="pea-panels">
          <div className="pea-panel">
            <div className="pea-panel__header">
              <div className="pea-panel__title">Comparison Matrix</div>
              <div className="pea-panel__meta">Side-by-side factor breakdown</div>
            </div>
            <ComparisonTable
              candidates={enriched.withPow}
              factors={FACTORS}
              winnerId={enriched.winner?.id}
            />
          </div>

          <div className="pea-panel">
            <div className="pea-panel__header">
              <div className="pea-panel__title">PoW Bar Chart</div>
              <div className="pea-panel__meta">Animated comparison (0–100)</div>
            </div>
            <ChartView candidates={enriched.withPow} winnerId={enriched.winner?.id} />
          </div>
        </section>

        <footer className="pea-footer">
          <div>
            Dynamic comparison supports <strong>2–4 candidates</strong>. Remove is disabled below 2.
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
