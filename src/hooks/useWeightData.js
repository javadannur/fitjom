import { useState, useCallback } from 'react'

const STORAGE_KEY = 'myfit_bw_v1'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function save(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export default function useWeightData() {
  const [entries, setEntries] = useState(load)

  const logWeight = useCallback((date, weight) => {
    setEntries((prev) => {
      const filtered = prev.filter((e) => e.date !== date)
      const next = [...filtered, { date, weight }].sort((a, b) => a.date.localeCompare(b.date))
      save(next)
      return next
    })
  }, [])

  const deleteEntry = useCallback((date) => {
    setEntries((prev) => {
      const next = prev.filter((e) => e.date !== date)
      save(next)
      return next
    })
  }, [])

  const clearAll = useCallback(() => {
    save([])
    setEntries([])
  }, [])

  const stats = {
    current: entries.length ? entries[entries.length - 1].weight : null,
    start: entries.length ? entries[0].weight : null,
    change: entries.length >= 2 ? entries[entries.length - 1].weight - entries[0].weight : null,
    days: entries.length,
  }

  let trend = 'No data yet'
  if (entries.length >= 3) {
    const recent = entries.slice(-3)
    const diff = recent[recent.length - 1].weight - recent[0].weight
    if (diff < -0.2) trend = 'Trending down — keep it up!'
    else if (diff > 0.2) trend = 'Trending up — check your intake'
    else trend = 'Holding steady — stay consistent'
  }

  return { entries, logWeight, deleteEntry, clearAll, stats, trend }
}
