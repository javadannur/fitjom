import useAppStore from '../store/useAppStore'

const tabList = [
  { id: 'workout', icon: '💪', label: 'Workout' },
  { id: 'grocery', icon: '🛒', label: 'Grocery' },
  { id: 'meals', icon: '🍽️', label: 'Meals' },
  { id: 'supps', icon: '💊', label: 'Supps' },
  { id: 'schedule', icon: '🗓️', label: 'Schedule' },
  { id: 'weight', icon: '⚖️', label: 'Weight' },
]

export default function TabBar() {
  const activeTab = useAppStore((s) => s.activeTab)
  const setActiveTab = useAppStore((s) => s.setActiveTab)

  return (
    <nav className="tab-bar">
      {tabList.map((t) => (
        <button
          key={t.id}
          className={`tab-item ${activeTab === t.id ? 'active' : ''}`}
          onClick={() => setActiveTab(t.id)}
        >
          <span className="tab-icon">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
