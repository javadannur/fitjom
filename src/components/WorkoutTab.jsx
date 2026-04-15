import { useState } from 'react'
import useAppStore from '../store/useAppStore'
import useRestTimer from '../hooks/useRestTimer'
import EditModal from './EditModal'
import { categories, exerciseLibrary } from '../data/exerciseLibrary'

const levels = ['beginner', 'intermediate', 'advanced', 'hyrox']
const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const exerciseFields = [
  { key: 'name', label: 'Name', placeholder: 'e.g. Dumbbell Bench Press' },
  { key: 'emoji', label: 'Emoji', placeholder: '💪' },
  { key: 'note', label: 'Form Note', type: 'textarea', placeholder: 'Form cue...' },
  { key: 'sets', label: 'Sets', type: 'number', step: 1 },
  { key: 'reps', label: 'Reps', placeholder: 'e.g. 8–10' },
  { key: 'weight', label: 'Weight', placeholder: 'e.g. 15–22 kg/hand' },
  { key: 'rest', label: 'Rest (seconds)', type: 'number', step: 5 },
  { key: 'superset', label: 'Superset', type: 'select', options: [
    { value: '', label: 'No (normal)' },
    { value: 'start', label: 'Superset start (A)' },
    { value: 'end', label: 'Superset end (B) — rest after this' },
  ]},
  { key: 'yt', label: 'YouTube URL', placeholder: 'https://...' },
]

const dayFields = [
  { key: 'dayLabel', label: 'Day Label', placeholder: 'e.g. Monday — Day 1' },
  { key: 'name', label: 'Workout Name', placeholder: 'e.g. Upper Push' },
  { key: 'emoji', label: 'Emoji', placeholder: '🏋️' },
]

function LevelSelector() {
  const level = useAppStore((s) => s.level)
  const setLevel = useAppStore((s) => s.setLevel)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const w = getWorkouts()
  return (
    <div className="level-selector">
      {levels.map((l) => (
        w[l] ? (
          <button key={l} className={`level-btn ${level === l ? 'active' : ''}`} onClick={() => setLevel(l)}>
            {w[l].label}
            <span className="level-sub">{w[l].subtitle}</span>
          </button>
        ) : null
      ))}
    </div>
  )
}

function WeekStrip() {
  const level = useAppStore((s) => s.level)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const updateScheduleDay = useAppStore((s) => s.updateScheduleDay)
  const schedule = getWorkouts()[level].schedule

  const toggleDay = (i) => {
    updateScheduleDay(level, i, schedule[i] === 'gym' ? 'rest' : 'gym')
  }

  return (
    <div>
      <p style={{ fontSize: '0.6rem', color: 'var(--muted)', marginBottom: 6, textAlign: 'center' }}>Tap to toggle gym/rest</p>
      <div className="week-strip">
        {dayNames.map((d, i) => (
          <div key={d} className={`week-day ${schedule[i]}`} onClick={() => toggleDay(i)} style={{ cursor: 'pointer' }}>
            <span className="week-day-label">{d}</span>
            <span className="week-day-icon">{schedule[i] === 'gym' ? '🏋️' : '😴'}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DayCard({ workout, idx, onStart, onEdit, onEditEx }) {
  const [open, setOpen] = useState(false)
  const level = useAppStore((s) => s.level)
  const deleteWorkoutDay = useAppStore((s) => s.deleteWorkoutDay)
  const deleteExercise = useAppStore((s) => s.deleteExercise)
  const exCount = workout.exercises.filter((e) => !e.isWarmup).length

  return (
    <div className="day-card">
      <div className="day-card-header">
        <div>
          <span className="day-card-emoji">{workout.emoji}</span>
          <span className="day-card-label">{workout.dayLabel}</span>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className="day-card-name">{workout.name}</span>
          <button className="btn-edit-sm" onClick={() => onEdit(idx)}>✎</button>
        </div>
      </div>
      <div className="day-card-meta">
        <span>{exCount} exercises</span>
        <span>{workout.totalSets} sets</span>
      </div>
      <button className="btn-start" onClick={() => onStart(idx)}>Start</button>
      <button className="btn-preview" onClick={() => setOpen(!open)}>
        {open ? 'Hide' : 'Preview & Edit'} exercises
      </button>
      {open && (
        <ul className="preview-list">
          {workout.exercises.map((e, i) => (
            <li key={i} className="preview-item-edit">
              <span>
                {e.superset === 'start' && <span className="superset-badge">SS-A</span>}
                {e.superset === 'end' && <span className="superset-badge">SS-B</span>}
                {e.emoji} {e.name} {!e.isWarmup ? `— ${e.sets}×${e.reps}` : ''}
              </span>
              {!e.isWarmup && (
                <div className="preview-actions">
                  <button className="btn-edit-sm" onClick={() => onEditEx(idx, i)}>✎</button>
                  <button className="btn-edit-sm btn-del-sm" onClick={() => deleteExercise(level, idx, i)}>✕</button>
                </div>
              )}
            </li>
          ))}
          <li>
            <button className="btn-add-inline" onClick={() => onEditEx(idx, -1)}>+ Add exercise</button>
          </li>
        </ul>
      )}
    </div>
  )
}

function ExerciseOverlay() {
  const { curDay, curEx, curSet, workoutActive, showFinisher, showComplete } = useAppStore()
  const { nextSet, nextExercise, setShowFinisher, setShowComplete, closeWorkout } = useAppStore()
  const level = useAppStore((s) => s.level)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const updateExercise = useAppStore((s) => s.updateExercise)
  const { restLeft, restTotal, isResting, startRest, skipRest } = useRestTimer()
  const [editingRest, setEditingRest] = useState(false)
  const [tempRest, setTempRest] = useState('')

  if (!workoutActive) return null

  const day = getWorkouts()[level].workouts[curDay]
  if (!day) return null

  if (showComplete) {
    const totalEx = day.exercises.filter((e) => !e.isWarmup).length
    return (
      <div className="overlay">
        <div className="overlay-content complete-overlay">
          <div className="complete-emoji">🎉</div>
          <h2>Workout Complete!</h2>
          <div className="complete-stats">
            <div className="stat-pill"><span>{totalEx}</span> exercises</div>
            <div className="stat-pill"><span>{day.totalSets}</span> sets</div>
            <div className="stat-pill"><span>~{day.totalSets * 8}</span> kcal</div>
          </div>
          <p className="complete-msg">Every rep counts. You showed up. That's what matters.</p>
          <button className="btn-action" onClick={closeWorkout}>Done</button>
        </div>
      </div>
    )
  }

  if (showFinisher) {
    return (
      <div className="overlay">
        <div className="overlay-content finisher-overlay">
          <div className="complete-emoji">🚶</div>
          <h2>Finisher: Incline Walk</h2>
          <div className="finisher-details">
            <div className="chip chip-blue">20 min</div>
            <div className="chip chip-purple">12% incline</div>
            <div className="chip chip-green">3–3.5 km/h</div>
          </div>
          <p className="finisher-note">Burns ~180 kcal. Great for fat loss without affecting recovery.</p>
          <button className="btn-action" onClick={() => { setShowFinisher(false); setShowComplete(true) }}>Complete Workout</button>
          <button className="btn-skip" onClick={() => { setShowFinisher(false); setShowComplete(true) }}>Skip finisher</button>
        </div>
      </div>
    )
  }

  const ex = day.exercises[curEx]
  if (!ex) return null
  const allExercises = day.exercises
  const isLast = curEx === allExercises.length - 1
  const setsComplete = ex.isWarmup || curSet > ex.sets

  // Check if next exercise is superset partner (skip rest between superset A→B)
  const nextEx = allExercises[curEx + 1]
  const isInSuperset = ex.superset === 'start' // current is SS-A, next is SS-B

  const handleAction = () => {
    if (ex.isWarmup || setsComplete) {
      if (isLast) { setShowFinisher(true) } else {
        nextExercise()
        // If superset start → no rest before the B exercise
        if (!isInSuperset && nextEx && !nextEx.isWarmup) {
          startRest(60, 'Get ready')
        }
      }
    } else {
      if (curSet < ex.sets) {
        nextSet()
        // If superset end → rest after completing a set of B, then back to A
        // Normal exercise → rest after each set
        if (ex.rest > 0 && !isInSuperset) startRest(ex.rest, 'Rest')
      } else {
        nextSet()
      }
    }
  }

  const handleSaveRest = () => {
    const newRest = Number(tempRest)
    if (newRest >= 0) {
      updateExercise(level, curDay, curEx, { rest: newRest })
    }
    setEditingRest(false)
  }

  const btnLabel = ex.isWarmup
    ? (isLast ? 'Complete Workout' : 'Done — Next Exercise →')
    : setsComplete
      ? (isLast ? 'Finish → Finisher' : isInSuperset ? 'Next (Superset) →' : 'Next Exercise →')
      : `Done ✓ Set ${curSet} of ${ex.sets}`

  return (
    <div className="overlay">
      <div className="overlay-content">
        <button className="overlay-close" onClick={closeWorkout}>✕</button>
        <div className="progress-dots">
          {allExercises.map((_, i) => (
            <div key={i} className={`dot ${i === curEx ? 'current' : i < curEx ? 'done' : ''}`} />
          ))}
        </div>

        {/* Superset indicator */}
        {(ex.superset === 'start' || ex.superset === 'end') && (
          <div className="superset-indicator">
            🔄 SUPERSET {ex.superset === 'start' ? 'A' : 'B'} {ex.superset === 'start' ? '— no rest, go straight to B' : '— rest after this set'}
          </div>
        )}

        <div className="ex-header">
          <span className="ex-emoji">{ex.emoji}</span>
          <h2 className="ex-name">{ex.name}</h2>
          <p className="ex-note">{ex.note}</p>
        </div>
        <div className="chip-row">
          {!ex.isWarmup && <div className="chip chip-purple">{ex.sets} × {ex.reps}</div>}
          {ex.weight && <div className="chip chip-blue">{ex.weight}</div>}
          {ex.rest > 0 && (
            <div className="chip chip-green chip-editable" onClick={() => { setTempRest(String(ex.rest)); setEditingRest(true) }}>
              {ex.rest}s rest ✎
            </div>
          )}
          {!ex.rest && !ex.isWarmup && (
            <div className="chip chip-green chip-editable" onClick={() => { setTempRest('60'); setEditingRest(true) }}>
              + Set rest
            </div>
          )}
        </div>

        {/* Inline rest editor */}
        {editingRest && (
          <div className="rest-edit-row">
            <label style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>Rest (seconds):</label>
            <input className="edit-input" type="number" value={tempRest} onChange={(e) => setTempRest(e.target.value)} style={{ width: 80, textAlign: 'center' }} />
            <button className="btn-small" onClick={handleSaveRest}>Save</button>
            <button className="btn-small" onClick={() => setEditingRest(false)}>Cancel</button>
          </div>
        )}

        {ex.yt && <a href={ex.yt} target="_blank" rel="noopener noreferrer" className="yt-link">▶ Watch tutorial</a>}
        {!ex.isWarmup && (
          <div className="set-circles">
            {Array.from({ length: ex.sets }, (_, i) => (
              <div key={i} className={`set-circle ${i + 1 === curSet ? 'current' : i + 1 < curSet ? 'done' : ''}`}>
                {i + 1 < curSet ? '✓' : i + 1}
              </div>
            ))}
          </div>
        )}
        {isResting && (
          <div className="rest-box">
            <span className="rest-label">{restLeft}s</span>
            <div className="rest-bar"><div className="rest-fill" style={{ width: `${(restLeft / restTotal) * 100}%` }} /></div>
            <button className="btn-skip" onClick={skipRest}>Skip</button>
          </div>
        )}
        {!isResting && <button className="btn-action" onClick={handleAction}>{btnLabel}</button>}
      </div>
    </div>
  )
}

export default function WorkoutTab() {
  const level = useAppStore((s) => s.level)
  const startWorkout = useAppStore((s) => s.startWorkout)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const updateWorkoutDay = useAppStore((s) => s.updateWorkoutDay)
  const addWorkoutDay = useAppStore((s) => s.addWorkoutDay)
  const deleteWorkoutDay = useAppStore((s) => s.deleteWorkoutDay)
  const updateExercise = useAppStore((s) => s.updateExercise)
  const addExercise = useAppStore((s) => s.addExercise)
  const resetTab = useAppStore((s) => s.resetTab)

  const prog = getWorkouts()[level]

  const [editDay, setEditDay] = useState(null)
  const [editEx, setEditEx] = useState(null)
  const [showPicker, setShowPicker] = useState(null)
  const [pickerCat, setPickerCat] = useState('dumbbell')
  const [pickerSearch, setPickerSearch] = useState('')

  const handleEditDay = (idx) => setEditDay(idx)
  const handleEditEx = (dayIdx, exIdx) => {
    if (exIdx === -1) {
      setShowPicker({ dayIdx })
      setPickerSearch('')
    } else {
      setEditEx({ dayIdx, exIdx })
    }
  }

  const handlePickExercise = (exercise) => {
    addExercise(level, showPicker.dayIdx, { ...exercise, sets: exercise.sets || 3, rest: exercise.rest || 90 })
    setShowPicker(null)
  }

  const handleCustomExercise = () => {
    const dayIdx = showPicker.dayIdx
    setShowPicker(null)
    setEditEx({ dayIdx, exIdx: -1 })
  }

  if (!prog) return <div style={{ textAlign: 'center', color: 'var(--muted)', padding: 40 }}>No programme found for this level.</div>

  return (
    <div>
      <div className="section-header-row">
        <LevelSelector />
      </div>
      <WeekStrip />
      <div className="day-cards">
        {prog.workouts.map((w, i) => (
          <DayCard key={i} workout={w} idx={i} onStart={startWorkout} onEdit={handleEditDay} onEditEx={handleEditEx} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button className="btn-add-block" onClick={() => setEditDay('new')}>+ Add Workout Day</button>
        <button className="btn-small btn-danger" onClick={() => resetTab('workout')}>Reset to defaults</button>
      </div>
      <ExerciseOverlay />

      {editDay !== null && (
        <EditModal
          title={editDay === 'new' ? 'Add Workout Day' : 'Edit Workout Day'}
          fields={dayFields}
          initial={editDay === 'new' ? { dayLabel: '', name: '', emoji: '💪' } : prog.workouts[editDay]}
          onSave={(vals) => {
            if (editDay === 'new') {
              addWorkoutDay(level, { ...vals, totalSets: 0, exercises: [
                { name: 'Warm-Up', emoji: '🔥', note: '5 minutes light cardio', sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true, yt: '' },
                { name: 'Cool-Down Stretch', emoji: '🧘', note: 'Hold stretches 20–30s', sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true, yt: '' },
              ]})
            } else {
              updateWorkoutDay(level, editDay, vals)
            }
          }}
          onDelete={editDay !== 'new' ? () => deleteWorkoutDay(level, editDay) : undefined}
          onClose={() => setEditDay(null)}
        />
      )}

      {/* Exercise Picker */}
      {showPicker && (
        <div className="edit-modal-backdrop" onClick={() => setShowPicker(null)}>
          <div className="edit-modal picker-modal" onClick={(e) => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3>Add Exercise</h3>
              <button className="overlay-close-sm" onClick={() => setShowPicker(null)}>✕</button>
            </div>
            <div className="picker-body">
              <div className="picker-cats">
                {categories.map((c) => (
                  <button key={c.value} className={`picker-cat ${pickerCat === c.value ? 'active' : ''}`} onClick={() => setPickerCat(c.value)}>
                    {c.emoji} {c.label}
                  </button>
                ))}
              </div>
              <input className="edit-input picker-search" placeholder="Search exercises..." value={pickerSearch} onChange={(e) => setPickerSearch(e.target.value)} />
              <div className="picker-list">
                {(exerciseLibrary[pickerCat] || [])
                  .filter((e) => !pickerSearch || e.name.toLowerCase().includes(pickerSearch.toLowerCase()) || e.muscle.toLowerCase().includes(pickerSearch.toLowerCase()))
                  .map((e, i) => (
                    <button key={i} className="picker-item" onClick={() => handlePickExercise(e)}>
                      <div className="picker-item-top">
                        <span className="picker-item-name">{e.emoji} {e.name}</span>
                        <span className="picker-item-muscle">{e.muscle}</span>
                      </div>
                      <div className="picker-item-meta">
                        {e.sets}×{e.reps} {e.weight ? `· ${e.weight}` : ''} · {e.rest}s rest
                      </div>
                    </button>
                  ))}
              </div>
              <button className="btn-add-block" style={{ marginTop: 8 }} onClick={handleCustomExercise}>
                + Create custom exercise
              </button>
            </div>
          </div>
        </div>
      )}

      {editEx !== null && (
        <EditModal
          title={editEx.exIdx === -1 ? 'Custom Exercise' : 'Edit Exercise'}
          fields={exerciseFields}
          initial={editEx.exIdx === -1
            ? { name: '', emoji: '💪', note: '', sets: 3, reps: '10–12', weight: '', rest: 90, superset: '', yt: '' }
            : prog.workouts[editEx.dayIdx].exercises[editEx.exIdx]
          }
          onSave={(vals) => {
            if (editEx.exIdx === -1) {
              addExercise(level, editEx.dayIdx, { ...vals, sets: Number(vals.sets) || 3, rest: Number(vals.rest) || 90 })
            } else {
              updateExercise(level, editEx.dayIdx, editEx.exIdx, { ...vals, sets: Number(vals.sets) || 3, rest: Number(vals.rest) || 90 })
            }
          }}
          onClose={() => setEditEx(null)}
        />
      )}
    </div>
  )
}
