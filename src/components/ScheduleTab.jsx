import { useState } from 'react'
import useAppStore from '../store/useAppStore'
import EditModal from './EditModal'

const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const prepFields = [
  { key: 'text', label: 'Prep Item', placeholder: 'e.g. Buy 2 Baker\'s Cottage chickens' },
]

export default function ScheduleTab() {
  const level = useAppStore((s) => s.level)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const updateScheduleDay = useAppStore((s) => s.updateScheduleDay)
  const getPrepChecklist = useAppStore((s) => s.getPrepChecklist)
  const updatePrepItem = useAppStore((s) => s.updatePrepItem)
  const addPrepItem = useAppStore((s) => s.addPrepItem)
  const deletePrepItem = useAppStore((s) => s.deletePrepItem)
  const resetTab = useAppStore((s) => s.resetTab)

  const prog = getWorkouts()[level]
  const schedule = prog.schedule
  const prepChecklist = getPrepChecklist()

  const [editPrep, setEditPrep] = useState(null) // idx or 'new'

  const getWorkoutForDay = (dayIdx) => {
    let gymCount = 0
    for (let i = 0; i <= dayIdx; i++) {
      if (schedule[i] === 'gym') gymCount++
    }
    return gymCount > 0 ? prog.workouts[gymCount - 1] : null
  }

  const toggleDay = (i) => {
    updateScheduleDay(level, i, schedule[i] === 'gym' ? 'rest' : 'gym')
  }

  return (
    <div>
      <div className="section-header-row">
        <h2 className="tab-title">🗓️ Weekly Schedule</h2>
        <button className="btn-small btn-danger" onClick={() => resetTab('schedule')}>Reset</button>
      </div>
      <p style={{ fontSize: '0.68rem', color: 'var(--muted)', marginBottom: 10 }}>Tap a day to toggle gym/rest</p>
      <div className="schedule-list">
        {dayNames.map((day, i) => {
          const isGym = schedule[i] === 'gym'
          const w = isGym ? getWorkoutForDay(i) : null
          return (
            <div key={day} className={`schedule-row ${isGym ? 'gym' : 'rest'}`} onClick={() => toggleDay(i)} style={{ cursor: 'pointer' }}>
              <span className="schedule-icon">{isGym ? '🏋️' : (i >= 5 ? '🚶' : '😴')}</span>
              <div className="schedule-info">
                <span className="schedule-day">{day}</span>
                <span className="schedule-label">
                  {w ? w.name : (i >= 5 ? 'Active Recovery (NEAT)' : 'Rest Day')}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <p className="neat-note">🚶 <strong>Sat/Sun Active Days:</strong> Walk, hike, swim, or play sports. Aim for 300–500 kcal NEAT burn.</p>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="section-header-row">
          <h3 className="card-title">📦 Sunday Meal Prep</h3>
        </div>
        <ul className="prep-list">
          {prepChecklist.map((item, i) => (
            <li key={i} className="prep-item-edit">
              <span>{item}</span>
              <div className="preview-actions">
                <button className="btn-edit-sm" onClick={() => setEditPrep(i)}>✎</button>
                <button className="btn-edit-sm btn-del-sm" onClick={() => deletePrepItem(i)}>✕</button>
              </div>
            </li>
          ))}
        </ul>
        <button className="btn-add-inline" onClick={() => setEditPrep('new')}>+ Add prep item</button>
      </div>

      {editPrep !== null && (
        <EditModal
          title={editPrep === 'new' ? 'Add Prep Item' : 'Edit Prep Item'}
          fields={prepFields}
          initial={editPrep === 'new' ? { text: '' } : { text: prepChecklist[editPrep] }}
          onSave={(vals) => {
            if (editPrep === 'new') addPrepItem(vals.text)
            else updatePrepItem(editPrep, vals.text)
          }}
          onDelete={editPrep !== 'new' ? () => deletePrepItem(editPrep) : undefined}
          onClose={() => setEditPrep(null)}
        />
      )}
    </div>
  )
}
