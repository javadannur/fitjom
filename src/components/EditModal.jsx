import { useState, useEffect } from 'react'

export default function EditModal({ title, fields, initial, onSave, onDelete, onClose }) {
  const [values, setValues] = useState(initial || {})

  useEffect(() => {
    setValues(initial || {})
  }, [initial])

  const set = (key, val) => setValues((v) => ({ ...v, [key]: val }))

  return (
    <div className="edit-modal-backdrop" onClick={onClose}>
      <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
        <div className="edit-modal-header">
          <h3>{title}</h3>
        </div>
        <div className="edit-modal-body">
          {fields.map((f) => (
            <div key={f.key} className="edit-field">
              <label className="edit-label">{f.label}</label>
              {f.type === 'select' ? (
                <select
                  className="edit-input"
                  value={values[f.key] || ''}
                  onChange={(e) => set(f.key, e.target.value)}
                >
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea
                  className="edit-input edit-textarea"
                  value={values[f.key] || ''}
                  onChange={(e) => set(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  rows={3}
                />
              ) : (
                <input
                  className="edit-input"
                  type={f.type || 'text'}
                  value={values[f.key] ?? ''}
                  onChange={(e) => set(f.key, f.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value)}
                  placeholder={f.placeholder}
                  step={f.step}
                />
              )}
            </div>
          ))}
        </div>
        <div className="edit-modal-footer">
          {onDelete && (
            <button className="btn-modal-delete" onClick={() => { onDelete(); onClose() }}>Delete</button>
          )}
          <div style={{ flex: 1 }} />
          <button className="btn-modal-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-modal-save" onClick={() => { onSave(values); onClose() }}>Save</button>
        </div>
      </div>
    </div>
  )
}
