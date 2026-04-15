import { useState } from 'react'
import useAppStore from '../store/useAppStore'
import EditModal from './EditModal'

const itemFields = [
  { key: 'name', label: 'Item Name', placeholder: 'e.g. Greek Yogurt' },
  { key: 'qty', label: 'Quantity / Frequency', placeholder: 'e.g. 2 tubs/week' },
  { key: 'where', label: 'Where to Buy', placeholder: 'e.g. Jaya Grocer' },
]

const sectionFields = [
  { key: 'title', label: 'Section Title', placeholder: 'e.g. Frozen Foods' },
  { key: 'emoji', label: 'Emoji', placeholder: '🧊' },
]

export default function GroceryTab() {
  const checked = useAppStore((s) => s.groceryChecked)
  const toggle = useAppStore((s) => s.toggleGrocery)
  const reset = useAppStore((s) => s.resetGrocery)
  const getGrocery = useAppStore((s) => s.getGrocery)
  const updateGroceryItem = useAppStore((s) => s.updateGroceryItem)
  const addGroceryItem = useAppStore((s) => s.addGroceryItem)
  const deleteGroceryItem = useAppStore((s) => s.deleteGroceryItem)
  const addGrocerySection = useAppStore((s) => s.addGrocerySection)
  const deleteGrocerySection = useAppStore((s) => s.deleteGrocerySection)
  const resetTab = useAppStore((s) => s.resetTab)

  const sections = getGrocery()
  const [editItem, setEditItem] = useState(null) // { sectionIdx, itemIdx } or { sectionIdx, itemIdx: -1 }
  const [editSection, setEditSection] = useState(null) // 'new' only

  return (
    <div>
      <div className="section-header-row">
        <h2 className="tab-title">🛒 Grocery List</h2>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn-small" onClick={reset}>Reset checks</button>
          <button className="btn-small btn-danger" onClick={() => resetTab('grocery')}>Reset all</button>
        </div>
      </div>
      {sections.map((section, si) => (
        <div key={si} className="card" style={{ marginBottom: 12 }}>
          <div className="section-header-row">
            <h3 className="card-title">{section.emoji} {section.title}</h3>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="btn-edit-sm" onClick={() => setEditItem({ sectionIdx: si, itemIdx: -1 })}>+</button>
              <button className="btn-edit-sm btn-del-sm" onClick={() => deleteGrocerySection(si)}>✕</button>
            </div>
          </div>
          <ul className="grocery-list">
            {section.items.map((item, ii) => {
              const key = `${si}-${ii}`
              const isDone = checked[key]
              return (
                <li key={key} className={`grocery-item ${isDone ? 'checked' : ''}`}>
                  <span className="grocery-check" onClick={() => toggle(key)}>{isDone ? '✕' : '○'}</span>
                  <div className="grocery-info" onClick={() => toggle(key)}>
                    <span className="grocery-name">{item.name}</span>
                    <span className="grocery-meta">{item.qty} · {item.where}</span>
                  </div>
                  <div className="item-actions">
                    <button className="btn-edit-sm" onClick={() => setEditItem({ sectionIdx: si, itemIdx: ii })}>✎</button>
                    <button className="btn-edit-sm btn-del-sm" onClick={() => deleteGroceryItem(si, ii)}>✕</button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <button className="btn-add-block" onClick={() => setEditSection('new')}>+ Add Section</button>

      {editItem && (
        <EditModal
          title={editItem.itemIdx === -1 ? 'Add Item' : 'Edit Item'}
          fields={itemFields}
          initial={editItem.itemIdx === -1 ? { name: '', qty: '', where: '' } : sections[editItem.sectionIdx].items[editItem.itemIdx]}
          onSave={(vals) => {
            if (editItem.itemIdx === -1) addGroceryItem(editItem.sectionIdx, vals)
            else updateGroceryItem(editItem.sectionIdx, editItem.itemIdx, vals)
          }}
          onDelete={editItem.itemIdx !== -1 ? () => deleteGroceryItem(editItem.sectionIdx, editItem.itemIdx) : undefined}
          onClose={() => setEditItem(null)}
        />
      )}

      {editSection && (
        <EditModal
          title="Add Section"
          fields={sectionFields}
          initial={{ title: '', emoji: '🛒' }}
          onSave={(vals) => addGrocerySection({ ...vals, items: [] })}
          onClose={() => setEditSection(null)}
        />
      )}
    </div>
  )
}
