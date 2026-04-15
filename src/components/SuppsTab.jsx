import { useState } from 'react'
import useAppStore from '../store/useAppStore'
import EditModal from './EditModal'

const suppFields = [
  { key: 'name', label: 'Name', placeholder: 'e.g. Creatine' },
  { key: 'emoji', label: 'Emoji', placeholder: '⚡' },
  { key: 'badge', label: 'Status', type: 'select', options: [
    { value: 'using', label: 'Using' },
    { value: 'recommended', label: 'Recommended' },
  ]},
  { key: 'dose', label: 'Dose', placeholder: 'e.g. 5g/day' },
  { key: 'when', label: 'When', placeholder: 'e.g. Morning' },
  { key: 'note', label: 'Note', type: 'textarea', placeholder: 'Additional info...' },
  { key: 'where', label: 'Where to Buy', placeholder: 'e.g. Guardian, Lazada' },
]

export default function SuppsTab() {
  const getSupplements = useAppStore((s) => s.getSupplements)
  const getSkipList = useAppStore((s) => s.getSkipList)
  const updateSupplement = useAppStore((s) => s.updateSupplement)
  const addSupplement = useAppStore((s) => s.addSupplement)
  const deleteSupplement = useAppStore((s) => s.deleteSupplement)
  const resetTab = useAppStore((s) => s.resetTab)

  const supps = getSupplements()
  const skipList = getSkipList()
  const [editIdx, setEditIdx] = useState(null) // idx or 'new'

  return (
    <div>
      <div className="section-header-row">
        <h2 className="tab-title">💊 Supplements</h2>
        <button className="btn-small btn-danger" onClick={() => resetTab('supps')}>Reset</button>
      </div>
      <div className="supp-cards">
        {supps.map((s, i) => (
          <div key={i} className="card" style={{ marginBottom: 10 }}>
            <div className="supp-header">
              <span className="supp-emoji">{s.emoji}</span>
              <span className="supp-name">{s.name}</span>
              <span className={`badge badge-${s.badge === 'using' ? 'green' : 'yellow'}`}>
                {s.badge === 'using' ? 'Using' : 'Recommended'}
              </span>
              <button className="btn-edit-sm" onClick={() => setEditIdx(i)}>✎</button>
              <button className="btn-edit-sm btn-del-sm" onClick={() => deleteSupplement(i)}>✕</button>
            </div>
            <div className="supp-details">
              <div className="supp-row"><strong>Dose:</strong> {s.dose}</div>
              <div className="supp-row"><strong>When:</strong> {s.when}</div>
              <div className="supp-row supp-note">{s.note}</div>
              <div className="supp-row supp-where">🛒 {s.where}</div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn-add-block" onClick={() => setEditIdx('new')}>+ Add Supplement</button>

      <div className="card warn-card" style={{ marginTop: 16 }}>
        <h3 className="card-title">⚠️ Skip These</h3>
        <ul className="skip-list">
          {skipList.map((item, i) => (
            <li key={i}>✕ {item}</li>
          ))}
        </ul>
      </div>

      {editIdx !== null && (
        <EditModal
          title={editIdx === 'new' ? 'Add Supplement' : 'Edit Supplement'}
          fields={suppFields}
          initial={editIdx === 'new' ? { name: '', emoji: '💊', badge: 'recommended', dose: '', when: '', note: '', where: '' } : supps[editIdx]}
          onSave={(vals) => { if (editIdx === 'new') addSupplement(vals); else updateSupplement(editIdx, vals) }}
          onDelete={editIdx !== 'new' ? () => deleteSupplement(editIdx) : undefined}
          onClose={() => setEditIdx(null)}
        />
      )}
    </div>
  )
}
