import { useState, useEffect, useRef, useCallback } from 'react'

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const notes = [880, 1100, 1320]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = freq
      osc.type = 'sine'
      gain.gain.value = 0.15
      osc.start(ctx.currentTime + i * 0.15)
      osc.stop(ctx.currentTime + i * 0.15 + 0.12)
    })
  } catch {}
}

export default function useRestTimer() {
  const [restLeft, setRestLeft] = useState(0)
  const [restTotal, setRestTotal] = useState(0)
  const [restLabel, setRestLabel] = useState('')
  const intervalRef = useRef(null)

  const startRest = useCallback((secs, label = 'Rest') => {
    setRestTotal(secs)
    setRestLeft(secs)
    setRestLabel(label)
  }, [])

  const skipRest = useCallback(() => {
    setRestLeft(0)
  }, [])

  useEffect(() => {
    if (restLeft <= 0) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }
    intervalRef.current = setInterval(() => {
      setRestLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          beep()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [restLeft > 0])

  const isResting = restLeft > 0

  return { restLeft, restTotal, restLabel, isResting, startRest, skipRest }
}
