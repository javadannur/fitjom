import { useState } from 'react'
import useWeightData from '../hooks/useWeightData'

function WeightChart({ entries }) {
  if (entries.length < 2) return null
  const w = 340, h = 160, px = 30, py = 20
  const weights = entries.map((e) => e.weight)
  const min = Math.min(...weights) - 0.5
  const max = Math.max(...weights) + 0.5
  const range = max - min || 1

  const points = entries.map((e, i) => ({
    x: px + (i / (entries.length - 1)) * (w - px * 2),
    y: py + (1 - (e.weight - min) / range) * (h - py * 2),
  }))

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const area = `${line} L${points[points.length - 1].x},${h - py} L${points[0].x},${h - py} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="weight-chart">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--blue)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--blue)" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#chartGrad)" />
      <path d={line} fill="none" stroke="var(--blue)" strokeWidth="2" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="var(--blue)" />
      ))}
    </svg>
  )
}

export default function WeightTab() {
  const { entries, logWeight, deleteEntry, clearAll, stats, trend } = useWeightData()
  const [weight, setWeight] = useState('')
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)

  const handleLog = () => {
    const w = parseFloat(weight)
    if (!w || w < 20 || w > 300) return
    logWeight(date, w)
    setWeight('')
  }

  const history = [...entries].reverse().slice(0, 20)

  return (
    <div>
      <h2 className="tab-title">⚖️ Weight Tracker</h2>

      {/* Log form */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="weight-form">
          <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} step="0.1" min="20" max="300" />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <button className="btn-action btn-sm" onClick={handleLog}>Log</button>
        </div>
      </div>

      {/* Stats */}
      {stats.current && (
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="weight-stats">
            <div className="wstat"><span className="wstat-val">{stats.current}</span><span className="wstat-label">Current</span></div>
            <div className="wstat"><span className="wstat-val">{stats.start}</span><span className="wstat-label">Start</span></div>
            <div className="wstat">
              <span className="wstat-val" style={{ color: stats.change < 0 ? 'var(--green)' : stats.change > 0 ? 'var(--accent2)' : 'var(--muted)' }}>
                {stats.change > 0 ? '+' : ''}{stats.change?.toFixed(1)}
              </span>
              <span className="wstat-label">Change</span>
            </div>
            <div className="wstat"><span className="wstat-val">{stats.days}</span><span className="wstat-label">Days</span></div>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="card" style={{ marginBottom: 12 }}>
        <WeightChart entries={entries} />
        {entries.length < 2 && <p style={{ textAlign: 'center', color: 'var(--muted)', padding: 20, fontSize: '0.82rem' }}>Log at least 2 entries to see chart</p>}
      </div>

      {/* Trend */}
      <div className="card" style={{ marginBottom: 12, padding: '12px 16px' }}>
        <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>📊 {trend}</p>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="card">
          <div className="section-header-row">
            <h3 className="card-title">History</h3>
            <button className="btn-small btn-danger" onClick={clearAll}>Clear all</button>
          </div>
          <ul className="history-list">
            {history.map((e, i) => {
              const prev = history[i + 1]
              const diff = prev ? e.weight - prev.weight : null
              return (
                <li key={e.date} className="history-item">
                  <div className="history-info">
                    <span className="history-date">{e.date}</span>
                    <span className="history-weight">{e.weight} kg</span>
                    {diff !== null && (
                      <span className={`history-diff ${diff < 0 ? 'down' : diff > 0 ? 'up' : ''}`}>
                        {diff > 0 ? '+' : ''}{diff.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <button className="btn-del" onClick={() => deleteEntry(e.date)}>✕</button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
