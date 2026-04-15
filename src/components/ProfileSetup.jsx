import { useState } from 'react'
import useAppStore from '../store/useAppStore'

const goals = [
  { value: 'fat-loss', label: 'Fat Loss', emoji: '🔥', desc: 'Lose body fat while keeping muscle' },
  { value: 'muscle-gain', label: 'Muscle Gain', emoji: '💪', desc: 'Build muscle and strength' },
  { value: 'recomp', label: 'Recomposition', emoji: '⚡', desc: 'Lose fat & gain muscle' },
  { value: 'maintain', label: 'Maintain', emoji: '🎯', desc: 'Stay at current fitness' },
]

const experienceLevels = [
  { value: 'beginner', label: 'Beginner', desc: '0–6 months training' },
  { value: 'intermediate', label: 'Intermediate', desc: '6 months – 2 years' },
  { value: 'advanced', label: 'Advanced', desc: '2+ years consistent' },
]

// Mifflin-St Jeor BMR
function calcBMR(weight, height, age, gender) {
  if (!weight || !height || !age) return 0
  if (gender === 'female') return Math.round(10 * weight + 6.25 * height - 5 * age - 161)
  return Math.round(10 * weight + 6.25 * height - 5 * age + 5)
}

function calcTDEE(bmr, experience) {
  const multipliers = { beginner: 1.375, intermediate: 1.55, advanced: 1.725 }
  return Math.round(bmr * (multipliers[experience] || 1.55))
}

function getCalTarget(tdee, goal) {
  if (goal === 'fat-loss') return Math.round(tdee * 0.8)
  if (goal === 'muscle-gain') return Math.round(tdee * 1.1)
  if (goal === 'recomp') return Math.round(tdee * 0.95)
  return tdee
}

function getMacros(calories, weight, goal) {
  // Protein: 2g/kg for all goals
  const protein = Math.round(weight * 2)
  let fatPct = 0.3
  if (goal === 'fat-loss') fatPct = 0.35 // higher fat for satiety / keto-friendly
  const fat = Math.round((calories * fatPct) / 9)
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4)
  return { protein, fat, carbs: Math.max(carbs, 20) }
}

function getWorkoutRec(experience) {
  if (experience === 'beginner') return { days: 3, split: 'Full Body', desc: '3 days/week full body — build a solid foundation' }
  if (experience === 'advanced') return { days: 5, split: 'PPL + Upper/Lower', desc: '5 days/week push/pull/legs + upper/lower split' }
  return { days: 4, split: 'Upper/Lower', desc: '4 days/week upper/lower split — optimal for growth' }
}

function getSuppRec(goal) {
  const base = ['Whey Protein (2 scoops/day)', 'Creatine Monohydrate (5g/day)', 'Multivitamin']
  if (goal === 'fat-loss') return [...base, 'Electrolytes (important for low-carb)', 'Fish Oil']
  if (goal === 'muscle-gain') return [...base, 'Fish Oil', 'Vitamin D3 + K2']
  return [...base, 'Magnesium (before bed)', 'Fish Oil']
}

export default function ProfileSetup({ isEditing, onClose }) {
  const profile = useAppStore((s) => s.profile)
  const setProfile = useAppStore((s) => s.setProfile)
  const setLevel = useAppStore((s) => s.setLevel)
  const updateMacros = useAppStore((s) => s.updateMacros)
  const startFresh = useAppStore((s) => s.startFresh)

  const [step, setStep] = useState(0)
  const [planChoice, setPlanChoice] = useState('javad') // 'javad' or 'custom'
  const [form, setForm] = useState(profile || {
    name: '',
    age: '',
    height: '',
    weight: '',
    gender: 'male',
    goal: '',
    experience: '',
  })

  const s = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleFinish = () => {
    const data = {
      ...form,
      age: Number(form.age) || 0,
      height: Number(form.height) || 0,
      weight: Number(form.weight) || 0,
    }
    setProfile(data)
    if (data.experience) setLevel(data.experience)

    // Auto-set macros based on BMR
    const bmr = calcBMR(data.weight, data.height, data.age, data.gender)
    const tdee = calcTDEE(bmr, data.experience)
    const target = getCalTarget(tdee, data.goal)
    const macros = getMacros(target, data.weight, data.goal)
    updateMacros({ calories: target, protein: macros.protein, fat: macros.fat, netCarbs: macros.carbs })

    // If custom, generate Malaysian meal plan based on BMR
    if (planChoice === 'custom') {
      startFresh(data.experience, target, data.gender)
    }

    if (onClose) onClose()
  }

  const canNext = () => {
    if (step === 0) return form.name.trim().length > 0
    if (step === 1) return form.age && form.height && form.weight
    if (step === 2) return form.goal
    if (step === 3) return form.experience
    if (step === 4) return planChoice
    return true
  }

  // 0:name, 1:stats, 2:goal, 3:experience, 4:plan choice, 5:recommendations
  const totalSteps = 6

  // BMR calculations for recommendation step
  const bmr = calcBMR(Number(form.weight), Number(form.height), Number(form.age), form.gender)
  const tdee = calcTDEE(bmr, form.experience)
  const calTarget = getCalTarget(tdee, form.goal)
  const macros = getMacros(calTarget, Number(form.weight), form.goal)
  const workoutRec = getWorkoutRec(form.experience)
  const suppRec = getSuppRec(form.goal)

  // === Edit mode ===
  if (isEditing) {
    return (
      <div className="overlay">
        <div className="overlay-content" style={{ padding: '20px 16px' }}>
          <button className="overlay-close" onClick={onClose}>✕</button>
          <div className="profile-icon">👤</div>
          <h2 style={{ marginBottom: 16, fontSize: '1.1rem' }}>Edit Profile</h2>
          <div className="profile-form">
            <div className="edit-field">
              <label className="edit-label">Name</label>
              <input className="edit-input" value={form.name} onChange={(e) => s('name', e.target.value)} placeholder="Your name" />
            </div>
            <div className="edit-field">
              <label className="edit-label">Gender</label>
              <div className="profile-gender-row">
                <button className={`profile-gender-btn ${form.gender === 'male' ? 'active' : ''}`} onClick={() => s('gender', 'male')}>Male</button>
                <button className={`profile-gender-btn ${form.gender === 'female' ? 'active' : ''}`} onClick={() => s('gender', 'female')}>Female</button>
              </div>
            </div>
            <div className="profile-row-3">
              <div className="edit-field">
                <label className="edit-label">Age</label>
                <input className="edit-input" type="number" value={form.age} onChange={(e) => s('age', e.target.value)} />
              </div>
              <div className="edit-field">
                <label className="edit-label">Height (cm)</label>
                <input className="edit-input" type="number" value={form.height} onChange={(e) => s('height', e.target.value)} />
              </div>
              <div className="edit-field">
                <label className="edit-label">Weight (kg)</label>
                <input className="edit-input" type="number" value={form.weight} onChange={(e) => s('weight', e.target.value)} />
              </div>
            </div>
            <div className="edit-field">
              <label className="edit-label">Goal</label>
              <div className="profile-options-sm">
                {goals.map((g) => (
                  <button key={g.value} className={`profile-option-sm ${form.goal === g.value ? 'active' : ''}`} onClick={() => s('goal', g.value)}>
                    {g.emoji} {g.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="edit-field">
              <label className="edit-label">Experience</label>
              <div className="profile-options-sm">
                {experienceLevels.map((l) => (
                  <button key={l.value} className={`profile-option-sm ${form.experience === l.value ? 'active' : ''}`} onClick={() => s('experience', l.value)}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button className="btn-action" style={{ marginTop: 14 }} onClick={handleFinish}>Save</button>
        </div>
      </div>
    )
  }

  // === Onboarding flow ===
  return (
    <div className="profile-setup">
      <div className="profile-setup-inner">
        {/* Progress bar */}
        <div className="profile-progress">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} className={`profile-progress-dot ${i <= step ? 'active' : ''}`} />
          ))}
        </div>

        <div className="profile-step-scroll">
          {/* Step 0: Name */}
          {step === 0 && (
            <div className="profile-step">
              <div className="profile-icon">👋</div>
              <h2 className="profile-heading">Welcome to fitJ</h2>
              <p className="profile-subtitle">Let's set up your profile</p>
              <div className="edit-field" style={{ marginTop: 20, textAlign: 'left' }}>
                <label className="edit-label">What's your name?</label>
                <input className="edit-input" value={form.name} onChange={(e) => s('name', e.target.value)} placeholder="Enter your name" autoFocus />
              </div>
            </div>
          )}

          {/* Step 1: Body stats */}
          {step === 1 && (
            <div className="profile-step">
              <div className="profile-icon">📏</div>
              <h2 className="profile-heading">Your stats</h2>
              <p className="profile-subtitle">We'll calculate your BMR from this</p>
              <div className="edit-field" style={{ marginTop: 16, textAlign: 'left' }}>
                <label className="edit-label">Gender</label>
                <div className="profile-gender-row">
                  <button className={`profile-gender-btn ${form.gender === 'male' ? 'active' : ''}`} onClick={() => s('gender', 'male')}>Male</button>
                  <button className={`profile-gender-btn ${form.gender === 'female' ? 'active' : ''}`} onClick={() => s('gender', 'female')}>Female</button>
                </div>
              </div>
              <div className="profile-stats-grid">
                <div className="edit-field">
                  <label className="edit-label">Age</label>
                  <input className="edit-input" type="number" value={form.age} onChange={(e) => s('age', e.target.value)} placeholder="25" />
                </div>
                <div className="edit-field">
                  <label className="edit-label">Height (cm)</label>
                  <input className="edit-input" type="number" value={form.height} onChange={(e) => s('height', e.target.value)} placeholder="170" />
                </div>
                <div className="edit-field">
                  <label className="edit-label">Weight (kg)</label>
                  <input className="edit-input" type="number" value={form.weight} onChange={(e) => s('weight', e.target.value)} placeholder="75" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Goal */}
          {step === 2 && (
            <div className="profile-step">
              <div className="profile-icon">🎯</div>
              <h2 className="profile-heading">Your goal</h2>
              <p className="profile-subtitle">What are you training for?</p>
              <div className="profile-options">
                {goals.map((g) => (
                  <button key={g.value} className={`profile-option ${form.goal === g.value ? 'active' : ''}`} onClick={() => s('goal', g.value)}>
                    <span className="profile-option-emoji">{g.emoji}</span>
                    <div className="profile-option-text">
                      <span className="profile-option-label">{g.label}</span>
                      <span className="profile-option-desc">{g.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 3 && (
            <div className="profile-step">
              <div className="profile-icon">🏋️</div>
              <h2 className="profile-heading">Experience level</h2>
              <p className="profile-subtitle">This sets your starting programme</p>
              <div className="profile-options">
                {experienceLevels.map((l) => (
                  <button key={l.value} className={`profile-option ${form.experience === l.value ? 'active' : ''}`} onClick={() => s('experience', l.value)}>
                    <div className="profile-option-text">
                      <span className="profile-option-label">{l.label}</span>
                      <span className="profile-option-desc">{l.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Plan Choice */}
          {step === 4 && (
            <div className="profile-step">
              <div className="profile-icon">📋</div>
              <h2 className="profile-heading">Choose your plan</h2>
              <p className="profile-subtitle">Start with a template or build your own</p>
              <div className="profile-options">
                <button className={`profile-option ${planChoice === 'javad' ? 'active' : ''}`} onClick={() => setPlanChoice('javad')}>
                  <span className="profile-option-emoji">⭐</span>
                  <div className="profile-option-text">
                    <span className="profile-option-label">Javad's Plan</span>
                    <span className="profile-option-desc">Pre-built workouts, keto meals, grocery list & supplements by the app creator</span>
                  </div>
                </button>
                <button className={`profile-option ${planChoice === 'custom' ? 'active' : ''}`} onClick={() => setPlanChoice('custom')}>
                  <span className="profile-option-emoji">✏️</span>
                  <div className="profile-option-text">
                    <span className="profile-option-label">Create My Own</span>
                    <span className="profile-option-desc">Start fresh — add your own workouts, meals, grocery items & supplements</span>
                  </div>
                </button>
              </div>
              {planChoice === 'javad' && (
                <div className="plan-preview">
                  <div className="plan-preview-title">Includes:</div>
                  <div className="plan-preview-items">
                    <span>💪 3 workout programmes (Beginner/Intermediate/Advanced)</span>
                    <span>🍽️ Full keto meal plan (~1,780 kcal)</span>
                    <span>🛒 Malaysia grocery list (Jaya Grocer, Giant, AEON)</span>
                    <span>💊 7 supplements with dosages</span>
                    <span>🗓️ Weekly schedule + Sunday meal prep</span>
                  </div>
                </div>
              )}
              {planChoice === 'custom' && (
                <div className="plan-preview">
                  <div className="plan-preview-title">You'll get:</div>
                  <div className="plan-preview-items">
                    <span>💪 Empty workout template — add your exercises</span>
                    <span>🍽️ BMR-based macro targets (auto-calculated)</span>
                    <span>🛒 Empty grocery list — add your items</span>
                    <span>💊 Empty supplement list — add what you take</span>
                    <span>✎ Everything is fully customisable later</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Recommendations */}
          {step === 5 && (
            <div className="profile-step">
              <div className="profile-icon">📊</div>
              <h2 className="profile-heading">Your Plan</h2>
              <p className="profile-subtitle">Based on your BMR & goals</p>

              {/* BMR/TDEE card */}
              <div className="rec-card">
                <div className="rec-card-title">🔥 Daily Calories</div>
                <div className="rec-stats-row">
                  <div className="rec-stat">
                    <span className="rec-stat-val">{bmr}</span>
                    <span className="rec-stat-label">BMR</span>
                  </div>
                  <span className="rec-arrow">→</span>
                  <div className="rec-stat">
                    <span className="rec-stat-val">{tdee}</span>
                    <span className="rec-stat-label">TDEE</span>
                  </div>
                  <span className="rec-arrow">→</span>
                  <div className="rec-stat rec-stat-highlight">
                    <span className="rec-stat-val">{calTarget}</span>
                    <span className="rec-stat-label">Target</span>
                  </div>
                </div>
              </div>

              {/* Macros card */}
              <div className="rec-card">
                <div className="rec-card-title">🥩 Daily Macros</div>
                <div className="rec-macros">
                  <div className="rec-macro"><span className="rec-macro-val" style={{ color: 'var(--green)' }}>{macros.protein}g</span><span className="rec-macro-label">Protein</span></div>
                  <div className="rec-macro"><span className="rec-macro-val" style={{ color: 'var(--accent)' }}>{macros.fat}g</span><span className="rec-macro-label">Fat</span></div>
                  <div className="rec-macro"><span className="rec-macro-val" style={{ color: 'var(--yellow)' }}>{macros.carbs}g</span><span className="rec-macro-label">Carbs</span></div>
                </div>
              </div>

              {/* Workout card */}
              <div className="rec-card">
                <div className="rec-card-title">🏋️ Workout</div>
                <div className="rec-text">
                  <strong>{workoutRec.days} days/week — {workoutRec.split}</strong>
                  <p>{workoutRec.desc}</p>
                </div>
              </div>

              {/* Supplements card */}
              <div className="rec-card">
                <div className="rec-card-title">💊 Supplements</div>
                <ul className="rec-list">
                  {suppRec.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="profile-nav">
          {step > 0 && (
            <button className="btn-small" onClick={() => setStep(step - 1)}>Back</button>
          )}
          <div style={{ flex: 1 }} />
          {step < totalSteps - 1 ? (
            <button className="btn-action btn-sm" style={{ width: 'auto', padding: '0 28px' }} disabled={!canNext()} onClick={() => setStep(step + 1)}>
              Next
            </button>
          ) : (
            <button className="btn-action btn-sm" style={{ width: 'auto', padding: '0 28px' }} onClick={handleFinish}>
              Let's Go 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
