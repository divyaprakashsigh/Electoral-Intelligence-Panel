import { useMemo } from 'react'

const clamp01to10 = (n) => Math.max(0, Math.min(10, Number(n) || 0))

function Pill({ tone = 'neutral', children }) {
  return <span className={`pea-pill pea-pill--${tone}`}>{children}</span>
}

function SliderRow({ label, value, onChange }) {
  return (
    <div className="pea-sliderRow">
      <div className="pea-sliderRow__top">
        <div className="pea-sliderRow__label">{label}</div>
        <div className="pea-sliderRow__value">{clamp01to10(value)}</div>
      </div>
      <input
        className="pea-slider"
        type="range"
        min={0}
        max={10}
        step={1}
        value={clamp01to10(value)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default function CandidateCard({
  candidate,
  factors,
  isWinner,
  canRemove,
  insights,
  onChange,
  onRemove,
}) {
  const powTone = useMemo(() => {
    if (candidate.pow >= 70) return 'good'
    if (candidate.pow >= 45) return 'warn'
    return 'bad'
  }, [candidate.pow])

  return (
    <section className={`pea-card ${isWinner ? 'pea-card--winner' : ''}`}>
      <div className="pea-card__top">
        <div className="pea-card__id">
          {isWinner ? <Pill tone="good">Winner</Pill> : <Pill tone="neutral">Candidate</Pill>}
        </div>

        <div className="pea-card__actions">
          <button className="pea-btn pea-btn--ghost" onClick={onRemove} disabled={!canRemove}>
            Remove
          </button>
        </div>
      </div>

      <div className="pea-card__header">
        <div className="pea-field">
          <label className="pea-label">Name</label>
          <input
            className="pea-input"
            value={candidate.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Candidate name"
          />
        </div>
        <div className="pea-field">
          <label className="pea-label">Party</label>
          <input
            className="pea-input"
            value={candidate.party}
            onChange={(e) => onChange({ party: e.target.value })}
            placeholder="Party name"
          />
        </div>
      </div>

      <div className="pea-card__pow">
        <div className="pea-card__powLabel">Probability of Win (PoW)</div>
        <div className={`pea-card__powValue pea-card__powValue--${powTone}`}>
          {candidate.pow.toFixed(1)}%
        </div>
      </div>

      {insights?.length ? (
        <div className="pea-insights">
          {insights.map((t) => (
            <Pill key={t} tone={t.startsWith('Strong') ? 'good' : 'bad'}>
              {t}
            </Pill>
          ))}
        </div>
      ) : (
        <div className="pea-insights pea-insights--empty">No standout strengths/weaknesses yet.</div>
      )}

      <div className="pea-card__sliders">
        {factors.map((f) => (
          <SliderRow
            key={f.key}
            label={f.label}
            value={candidate[f.key]}
            onChange={(v) => onChange({ [f.key]: v })}
          />
        ))}
      </div>
    </section>
  )
}

