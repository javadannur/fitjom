import useAppStore from '../store/useAppStore'

const goalLabels = {
  'fat-loss': 'Fat Loss',
  'muscle-gain': 'Muscle Gain',
  'recomp': 'Recomp',
  'maintain': 'Maintain',
}

export default function Header() {
  const level = useAppStore((s) => s.level)
  const profile = useAppStore((s) => s.profile)
  const planMode = useAppStore((s) => s.planMode)
  const getWorkouts = useAppStore((s) => s.getWorkouts)
  const setShowProfile = useAppStore((s) => s.setShowProfile)
  const prog = getWorkouts()[level]

  const initials = profile?.name
    ? profile.name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <header className="app-header">
      <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button className="profile-avatar" onClick={() => setShowProfile(true)}>
          {initials}
        </button>
        <div>
          <span className="app-name">fitJ</span>
          {profile?.name && <span className="header-greeting">Hi, {profile.name.split(' ')[0]}</span>}
        </div>
      </div>
      <div className="header-badges">
        <span className="badge badge-purple">{prog.label}</span>
        {profile?.goal && <span className="badge badge-green">{goalLabels[profile.goal] || profile.goal}</span>}
        <span className={`badge ${planMode === 'javad' ? 'badge-yellow' : 'badge-red'}`}>
          {planMode === 'javad' ? "Javad's" : 'Custom'}
        </span>
      </div>
    </header>
  )
}
