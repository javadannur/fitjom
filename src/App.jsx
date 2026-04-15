import { useState } from 'react'
import useAppStore from './store/useAppStore'
import Header from './components/Header'
import TabBar from './components/TabBar'
import ProfileSetup from './components/ProfileSetup'
import WorkoutTab from './components/WorkoutTab'
import GroceryTab from './components/GroceryTab'
import MealTab from './components/MealTab'
import SuppsTab from './components/SuppsTab'
import ScheduleTab from './components/ScheduleTab'
import WeightTab from './components/WeightTab'
import './App.css'

const tabs = {
  workout: WorkoutTab,
  grocery: GroceryTab,
  meals: MealTab,
  supps: SuppsTab,
  schedule: ScheduleTab,
  weight: WeightTab,
}

function PlanBanner({ onTryJavad, onCreateMine }) {
  const planMode = useAppStore((s) => s.planMode)

  if (planMode === 'javad') {
    return (
      <div className="plan-banner plan-banner-javad">
        <div className="plan-banner-text">
          <span className="plan-banner-label">⭐ You're on Javad's Plan</span>
          <span className="plan-banner-desc">Pre-built keto workouts, meals & supplements</span>
        </div>
        <button className="btn-small" onClick={onCreateMine}>Create Mine</button>
      </div>
    )
  }

  return (
    <div className="plan-banner plan-banner-custom">
      <div className="plan-banner-text">
        <span className="plan-banner-label">✏️ Your Custom Plan</span>
        <span className="plan-banner-desc">Personalised for your BMR</span>
      </div>
      <button className="btn-small btn-try-javad" onClick={onTryJavad}>Try Javad's Plan</button>
    </div>
  )
}

function SwitchConfirmModal({ onConfirm, onClose }) {
  return (
    <div className="edit-modal-backdrop" onClick={onClose}>
      <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
        <div className="edit-modal-header">
          <h3>Switch to Javad's Plan?</h3>
          <button className="overlay-close-sm" onClick={onClose}>✕</button>
        </div>
        <div className="edit-modal-body">
          <p style={{ fontSize: '0.82rem', marginBottom: 12 }}>
            This will replace your current workouts, meals, grocery list and supplements with Javad's pre-built plan:
          </p>
          <div className="plan-preview" style={{ margin: 0 }}>
            <div className="plan-preview-items">
              <span>💪 3 workout programmes (Beginner/Intermediate/Advanced)</span>
              <span>🍽️ Full keto meal plan (~1,780 kcal)</span>
              <span>🛒 Malaysia grocery list</span>
              <span>💊 7 supplements with dosages</span>
              <span>🗓️ Weekly schedule + meal prep</span>
            </div>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 10 }}>
            Your weight tracker data will be kept. You can switch back to custom anytime.
          </p>
        </div>
        <div className="edit-modal-footer">
          <button className="btn-small" onClick={onClose}>Cancel</button>
          <div style={{ flex: 1 }} />
          <button className="btn-action btn-sm" style={{ width: 'auto', padding: '0 20px', minHeight: 36 }}
            onClick={onConfirm}>
            Switch
          </button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const activeTab = useAppStore((s) => s.activeTab)
  const profile = useAppStore((s) => s.profile)
  const showProfile = useAppStore((s) => s.showProfile)
  const setShowProfile = useAppStore((s) => s.setShowProfile)
  const switchToJavadPlan = useAppStore((s) => s.switchToJavadPlan)
  const startFresh = useAppStore((s) => s.startFresh)
  const ActiveComponent = tabs[activeTab]

  const [showSwitchConfirm, setShowSwitchConfirm] = useState(false)
  const [showCreateConfirm, setShowCreateConfirm] = useState(false)

  if (!profile) {
    return <ProfileSetup />
  }

  return (
    <>
      <Header />
      <main className="content">
        <PlanBanner
          onTryJavad={() => setShowSwitchConfirm(true)}
          onCreateMine={() => setShowCreateConfirm(true)}
        />
        <ActiveComponent />
      </main>
      <TabBar />

      {/* Modals rendered at root level, outside <main> */}
      {showSwitchConfirm && (
        <SwitchConfirmModal
          onConfirm={() => { switchToJavadPlan(); setShowSwitchConfirm(false) }}
          onClose={() => setShowSwitchConfirm(false)}
        />
      )}

      {showCreateConfirm && (
        <div className="edit-modal-backdrop" onClick={() => setShowCreateConfirm(false)}>
          <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="edit-modal-header">
              <h3>Create your own plan?</h3>
              <button className="overlay-close-sm" onClick={() => setShowCreateConfirm(false)}>✕</button>
            </div>
            <div className="edit-modal-body">
              <p style={{ fontSize: '0.82rem', marginBottom: 12 }}>
                This will replace Javad's plan with a fresh custom plan based on your BMR:
              </p>
              <div className="plan-preview" style={{ margin: 0 }}>
                <div className="plan-preview-items">
                  <span>💪 Empty workout template — add your exercises</span>
                  <span>🍽️ Malaysian meal plan based on your calories</span>
                  <span>🛒 Empty grocery list — add your items</span>
                  <span>💊 Empty supplement list</span>
                </div>
              </div>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 10 }}>
                Your weight tracker data will be kept. You can switch back to Javad's plan anytime.
              </p>
            </div>
            <div className="edit-modal-footer">
              <button className="btn-small" onClick={() => setShowCreateConfirm(false)}>Cancel</button>
              <div style={{ flex: 1 }} />
              <button className="btn-action btn-sm" style={{ width: 'auto', padding: '0 20px', minHeight: 36 }}
                onClick={() => { startFresh(profile?.experience, 1600, profile?.gender); setShowCreateConfirm(false) }}>
                Create Mine
              </button>
            </div>
          </div>
        </div>
      )}

      {showProfile && (
        <ProfileSetup isEditing onClose={() => setShowProfile(false)} />
      )}
    </>
  )
}

export default App
