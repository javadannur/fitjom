import { useState } from 'react'
import useAppStore from '../store/useAppStore'
import { postKetoExitPlan } from '../data/meals'
import EditModal from './EditModal'

const mealFields = [
  { key: 'time', label: 'Time', placeholder: '7:00 AM' },
  { key: 'name', label: 'Meal Name', placeholder: 'Breakfast' },
  { key: 'emoji', label: 'Emoji', placeholder: '🍳' },
  { key: 'kcal', label: 'Total kcal', type: 'number' },
  { key: 'tip', label: 'Tip', type: 'textarea', placeholder: 'Optional tip...' },
]

const mealItemFields = [
  { key: 'name', label: 'Food Item', placeholder: 'e.g. 3 whole eggs' },
  { key: 'kcal', label: 'Calories', type: 'number' },
  { key: 'p', label: 'Protein (g)', type: 'number' },
  { key: 'f', label: 'Fat (g)', type: 'number' },
  { key: 'c', label: 'Carbs (g)', type: 'number' },
]

const macroFields = [
  { key: 'calories', label: 'Daily Calories', type: 'number' },
  { key: 'protein', label: 'Protein (g)', type: 'number' },
  { key: 'fat', label: 'Fat (g)', type: 'number' },
  { key: 'netCarbs', label: 'Net Carbs (g)', type: 'number' },
]

const cheatFields = [
  { key: 'name', label: 'Meal Name', placeholder: 'e.g. Nasi Lemak' },
  { key: 'note', label: 'Note', placeholder: 'With ayam goreng berempah' },
]

function MacroBar({ macros, onEdit }) {
  return (
    <div className="macro-bar" style={{ cursor: 'pointer', position: 'relative' }} onClick={onEdit}>
      <div className="macro-item"><span className="macro-val" style={{ color: 'var(--yellow)' }}>{macros.calories}</span><span className="macro-label">kcal</span></div>
      <div className="macro-item"><span className="macro-val" style={{ color: 'var(--green)' }}>{macros.protein}g</span><span className="macro-label">protein</span></div>
      <div className="macro-item"><span className="macro-val" style={{ color: 'var(--accent)' }}>{macros.fat}g</span><span className="macro-label">fat</span></div>
      <div className="macro-item"><span className="macro-val" style={{ color: 'var(--accent2)' }}>{'<'}{macros.netCarbs}g</span><span className="macro-label">net carbs</span></div>
      <span className="btn-edit-sm" style={{ position: 'absolute', top: 4, right: 8 }}>✎</span>
    </div>
  )
}

function MealCard({ meal, mealIdx, onEditMeal, onEditItem, onAddItem, onDeleteItem }) {
  const [open, setOpen] = useState(false)
  const deleteMeal = useAppStore((s) => s.deleteMeal)

  return (
    <div className="card mc" style={{ marginBottom: 10 }}>
      <div className="meal-header" onClick={() => setOpen(!open)}>
        <span className="meal-time">{meal.time}</span>
        <span className="meal-emoji">{meal.emoji}</span>
        <span className="meal-name">{meal.name}</span>
        <span className="meal-kcal">~{meal.kcal} kcal</span>
        <span className="meal-chevron">{open ? '▾' : '▸'}</span>
      </div>
      {open && (
        <div className="meal-body">
          <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
            <button className="btn-edit-sm" onClick={() => onEditMeal(mealIdx)}>✎ Edit meal</button>
            <button className="btn-edit-sm btn-del-sm" onClick={() => deleteMeal(mealIdx)}>✕ Delete</button>
          </div>
          {meal.items.map((item, i) => (
            <div key={i} className="meal-item">
              <span className="meal-item-name">{item.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="meal-item-macros">{item.kcal > 0 ? `${item.kcal} kcal` : ''}</span>
                <button className="btn-edit-sm" onClick={() => onEditItem(mealIdx, i)}>✎</button>
                <button className="btn-edit-sm btn-del-sm" onClick={() => onDeleteItem(mealIdx, i)}>✕</button>
              </div>
            </div>
          ))}
          <button className="btn-add-inline" onClick={() => onAddItem(mealIdx)}>+ Add food item</button>
          {meal.tip && <p className="meal-tip">💡 {meal.tip}</p>}
        </div>
      )}
    </div>
  )
}

export default function MealTab() {
  const planMode = useAppStore((s) => s.planMode)
  const getMeals = useAppStore((s) => s.getMeals)
  const getMacros = useAppStore((s) => s.getMacros)
  const getCheatMeals = useAppStore((s) => s.getCheatMeals)
  const updateMeal = useAppStore((s) => s.updateMeal)
  const addMeal = useAppStore((s) => s.addMeal)
  const updateMealItem = useAppStore((s) => s.updateMealItem)
  const addMealItem = useAppStore((s) => s.addMealItem)
  const deleteMealItem = useAppStore((s) => s.deleteMealItem)
  const updateMacros = useAppStore((s) => s.updateMacros)
  const updateCheatMeal = useAppStore((s) => s.updateCheatMeal)
  const addCheatMeal = useAppStore((s) => s.addCheatMeal)
  const deleteCheatMeal = useAppStore((s) => s.deleteCheatMeal)
  const resetTab = useAppStore((s) => s.resetTab)

  const meals = getMeals()
  const macros = getMacros()
  const cheats = getCheatMeals()

  const [editMacro, setEditMacro] = useState(false)
  const [editMeal, setEditMeal] = useState(null)
  const [editItem, setEditItem] = useState(null) // { mealIdx, itemIdx } or { mealIdx, itemIdx: -1 }
  const [editCheat, setEditCheat] = useState(null) // idx or 'new'

  return (
    <div>
      <div className="section-header-row">
        <h2 className="tab-title">🍽️ Daily Meal Plan</h2>
        <button className="btn-small btn-danger" onClick={() => resetTab('meals')}>Reset</button>
      </div>
      <MacroBar macros={macros} onEdit={() => setEditMacro(true)} />
      {meals.map((m, i) => (
        <MealCard
          key={m.id || i}
          meal={m}
          mealIdx={i}
          onEditMeal={(idx) => setEditMeal(idx)}
          onEditItem={(mi, ii) => setEditItem({ mealIdx: mi, itemIdx: ii })}
          onAddItem={(mi) => setEditItem({ mealIdx: mi, itemIdx: -1 })}
          onDeleteItem={deleteMealItem}
        />
      ))}
      <button className="btn-add-block" onClick={() => setEditMeal('new')}>+ Add Meal</button>

      {planMode === 'javad' && (
        <div className="card" style={{ marginTop: 20 }}>
          <h3 className="card-title">📈 Post-Keto Exit Plan</h3>
          {postKetoExitPlan.map((p, i) => (
            <div key={i} className="exit-row">
              <span className="exit-week">{p.week}</span>
              <span className="exit-carbs">{p.carbs}</span>
              <span className="exit-note">{p.note}</span>
            </div>
          ))}
        </div>
      )}

      <div className="card" style={{ marginTop: 12 }}>
        <h3 className="card-title">🍜 Cheat Meals {planMode === 'javad' ? '(2×/week)' : '(optional)'}</h3>
        {cheats.map((c, i) => (
          <div key={i} className="cheat-row" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ flex: 1 }}><span className="cheat-name">{c.name}</span> <span className="cheat-note">{c.note}</span></span>
            <button className="btn-edit-sm" onClick={() => setEditCheat(i)}>✎</button>
            <button className="btn-edit-sm btn-del-sm" onClick={() => deleteCheatMeal(i)}>✕</button>
          </div>
        ))}
        <button className="btn-add-inline" style={{ marginTop: 8 }} onClick={() => setEditCheat('new')}>+ Add cheat meal</button>
      </div>

      {editMacro && (
        <EditModal title="Edit Daily Macros" fields={macroFields} initial={macros}
          onSave={(vals) => updateMacros({ calories: Number(vals.calories), protein: Number(vals.protein), fat: Number(vals.fat), netCarbs: Number(vals.netCarbs) })}
          onClose={() => setEditMacro(false)}
        />
      )}

      {editMeal !== null && (
        <EditModal
          title={editMeal === 'new' ? 'Add Meal' : 'Edit Meal'}
          fields={mealFields}
          initial={editMeal === 'new' ? { time: '', name: '', emoji: '🍽️', kcal: 0, tip: '' } : meals[editMeal]}
          onSave={(vals) => {
            if (editMeal === 'new') addMeal({ ...vals, id: `meal-${Date.now()}`, kcal: Number(vals.kcal), items: [] })
            else updateMeal(editMeal, { ...vals, kcal: Number(vals.kcal) })
          }}
          onClose={() => setEditMeal(null)}
        />
      )}

      {editItem && (
        <EditModal
          title={editItem.itemIdx === -1 ? 'Add Food Item' : 'Edit Food Item'}
          fields={mealItemFields}
          initial={editItem.itemIdx === -1 ? { name: '', kcal: 0, p: 0, f: 0, c: 0 } : meals[editItem.mealIdx].items[editItem.itemIdx]}
          onSave={(vals) => {
            const parsed = { name: vals.name, kcal: Number(vals.kcal) || 0, p: Number(vals.p) || 0, f: Number(vals.f) || 0, c: Number(vals.c) || 0 }
            if (editItem.itemIdx === -1) addMealItem(editItem.mealIdx, parsed)
            else updateMealItem(editItem.mealIdx, editItem.itemIdx, parsed)
          }}
          onDelete={editItem.itemIdx !== -1 ? () => deleteMealItem(editItem.mealIdx, editItem.itemIdx) : undefined}
          onClose={() => setEditItem(null)}
        />
      )}

      {editCheat !== null && (
        <EditModal
          title={editCheat === 'new' ? 'Add Cheat Meal' : 'Edit Cheat Meal'}
          fields={cheatFields}
          initial={editCheat === 'new' ? { name: '', note: '' } : cheats[editCheat]}
          onSave={(vals) => { if (editCheat === 'new') addCheatMeal(vals); else updateCheatMeal(editCheat, vals) }}
          onDelete={editCheat !== 'new' ? () => deleteCheatMeal(editCheat) : undefined}
          onClose={() => setEditCheat(null)}
        />
      )}
    </div>
  )
}
