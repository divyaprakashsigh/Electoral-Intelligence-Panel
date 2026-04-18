const clamp01to10 = (n) => Math.max(0, Math.min(10, Number(n) || 0))

function FactorCell({ value, tone }) {
  return <span className={`pea-cellVal pea-cellVal--${tone}`}>{value}</span>
}

export default function ComparisonTable({ candidates, factors, winnerId }) {
  const byFactorExtrema = Object.fromEntries(
    factors.map((f) => {
      const values = candidates.map((c) => clamp01to10(c[f.key]))
      const max = Math.max(...values)
      const min = Math.min(...values)
      return [f.key, { max, min }]
    }),
  )

  return (
    <div className="pea-tableWrap">
      <table className="pea-table">
        <thead>
          <tr>
            <th className="pea-th pea-th--factor">Factor</th>
            {candidates.map((c) => (
              <th key={c.id} className={`pea-th ${c.id === winnerId ? 'pea-th--winner' : ''}`}>
                <div className="pea-thName">{c.name}</div>
                <div className="pea-thParty">{c.party}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {factors.map((f) => {
            const ext = byFactorExtrema[f.key]
            return (
              <tr key={f.key}>
                <td className="pea-td pea-td--factor">
                  <div className="pea-factorLabel">{f.label}</div>
                  <div className="pea-factorMeta">{Math.round(f.weight * 100)}% weight</div>
                </td>
                {candidates.map((c) => {
                  const v = clamp01to10(c[f.key])
                  const tone = v === ext.max ? 'good' : v === ext.min ? 'bad' : 'neutral'
                  return (
                    <td key={c.id} className={`pea-td ${c.id === winnerId ? 'pea-td--winner' : ''}`}>
                      <FactorCell value={v} tone={tone} />
                    </td>
                  )
                })}
              </tr>
            )
          })}

          <tr className="pea-finalRow">
            <td className="pea-td pea-td--factor">
              <div className="pea-factorLabel pea-factorLabel--final">Final Score (PoW)</div>
              <div className="pea-factorMeta">Normalized 0–100</div>
            </td>
            {candidates.map((c) => (
              <td
                key={c.id}
                className={`pea-td pea-td--final ${c.id === winnerId ? 'pea-td--winner' : ''}`}
              >
                <div className={`pea-finalPow ${c.id === winnerId ? 'pea-finalPow--winner' : ''}`}>
                  {c.pow.toFixed(1)}%
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="pea-tableNote">
        Cells are color-coded per factor: best (green), weakest (red).
      </div>
    </div>
  )
}

