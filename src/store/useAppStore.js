import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { workouts as defaultWorkouts } from '../data/workouts'
import { grocerySections as defaultGrocery } from '../data/grocery'
import { meals as defaultMeals, dailyMacros as defaultMacros, cheatMeals as defaultCheatMeals } from '../data/meals'
import { supplements as defaultSupplements, skipList as defaultSkipList } from '../data/supplements'
import { generateMealPlan, malaysianCheatMeals } from '../data/mealTemplates'

const defaultPrepChecklist = [
  "Buy 2 Baker's Cottage chickens",
  'Hard-boil 10 eggs for the week',
  'Wash and portion bayam into bags',
  'Bag almonds into daily portions (25g each)',
  'Check whey protein stock',
  'Refill water bottles',
  'Prep ACV + salt morning drinks',
]

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

const useAppStore = create(
  persist(
    (set, get) => ({
      // === Profile ===
      profile: null, // null = not set up yet
      setProfile: (data) => set({ profile: data }),
      showProfile: false,
      setShowProfile: (v) => set({ showProfile: v }),
      planMode: 'javad', // 'javad' = use Javad's defaults, 'custom' = user's own
      setPlanMode: (mode) => set({ planMode: mode }),

      // Start fresh with BMR-based Malaysian meal templates
      startFresh: (level, calTarget, gender) => {
        const emptyWorkouts = deepClone(defaultWorkouts)
        Object.keys(emptyWorkouts).forEach((lv) => {
          emptyWorkouts[lv].workouts = [{
            dayLabel: 'Day 1', name: 'My Workout', emoji: '💪', totalSets: 0,
            exercises: [
              { name: 'Warm-Up', emoji: '🔥', note: '5 minutes light cardio', sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true, yt: '' },
              { name: 'Cool-Down Stretch', emoji: '🧘', note: 'Hold stretches 20–30s', sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true, yt: '' },
            ]
          }]
        })
        const meals = generateMealPlan(calTarget || 1600, gender || 'male')
        set({
          planMode: 'custom',
          customWorkouts: emptyWorkouts,
          customGrocery: [{ title: 'My Groceries', emoji: '🛒', items: [] }],
          customMeals: meals,
          customCheatMeals: [],
          customSupplements: [],
          customSkipList: [],
          customPrepChecklist: [],
        })
      },

      activeTab: 'workout',
      setActiveTab: (tab) => set({ activeTab: tab }),

      level: 'intermediate',
      setLevel: (level) => set({ level }),

      // === Custom data (persisted) ===
      customWorkouts: null, // null = use defaults
      customGrocery: null,
      customMeals: null,
      customMacros: null,
      customCheatMeals: null,
      customSupplements: null,
      customSkipList: null,
      customPrepChecklist: null,
      customSchedule: null, // per-level: { beginner: [...], intermediate: [...], advanced: [...] }

      // Getters that fall back to defaults
      getWorkouts: () => {
        const s = get()
        return s.customWorkouts || defaultWorkouts
      },
      getGrocery: () => get().customGrocery || defaultGrocery,
      getMeals: () => get().customMeals || defaultMeals,
      getMacros: () => get().customMacros || defaultMacros,
      getCheatMeals: () => get().customCheatMeals || defaultCheatMeals,
      getSupplements: () => get().customSupplements || defaultSupplements,
      getSkipList: () => get().customSkipList || defaultSkipList,
      getPrepChecklist: () => get().customPrepChecklist || defaultPrepChecklist,
      getSchedule: (level) => {
        const s = get()
        if (s.customSchedule && s.customSchedule[level]) return s.customSchedule[level]
        const w = s.customWorkouts || defaultWorkouts
        return w[level].schedule
      },

      // === Workout mutations ===
      updateExercise: (level, dayIdx, exIdx, data) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        Object.assign(w[level].workouts[dayIdx].exercises[exIdx], data)
        return { customWorkouts: w }
      }),
      addExercise: (level, dayIdx, exercise) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        const day = w[level].workouts[dayIdx]
        // Insert before cooldown (last item)
        const lastIdx = day.exercises.length - 1
        const last = day.exercises[lastIdx]
        if (last && last.isWarmup && last.name.includes('Cool')) {
          day.exercises.splice(lastIdx, 0, exercise)
        } else {
          day.exercises.push(exercise)
        }
        day.totalSets = day.exercises.filter(e => !e.isWarmup).reduce((sum, e) => sum + (e.sets || 0), 0)
        return { customWorkouts: w }
      }),
      deleteExercise: (level, dayIdx, exIdx) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        w[level].workouts[dayIdx].exercises.splice(exIdx, 1)
        const day = w[level].workouts[dayIdx]
        day.totalSets = day.exercises.filter(e => !e.isWarmup).reduce((sum, e) => sum + (e.sets || 0), 0)
        return { customWorkouts: w }
      }),
      updateWorkoutDay: (level, dayIdx, data) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        Object.assign(w[level].workouts[dayIdx], data)
        return { customWorkouts: w }
      }),
      addWorkoutDay: (level, day) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        w[level].workouts.push(day)
        return { customWorkouts: w }
      }),
      deleteWorkoutDay: (level, dayIdx) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        w[level].workouts.splice(dayIdx, 1)
        return { customWorkouts: w }
      }),

      // === Grocery mutations ===
      updateGroceryItem: (sectionIdx, itemIdx, data) => set((s) => {
        const g = deepClone(s.customGrocery || defaultGrocery)
        Object.assign(g[sectionIdx].items[itemIdx], data)
        return { customGrocery: g }
      }),
      addGroceryItem: (sectionIdx, item) => set((s) => {
        const g = deepClone(s.customGrocery || defaultGrocery)
        g[sectionIdx].items.push(item)
        return { customGrocery: g }
      }),
      deleteGroceryItem: (sectionIdx, itemIdx) => set((s) => {
        const g = deepClone(s.customGrocery || defaultGrocery)
        g[sectionIdx].items.splice(itemIdx, 1)
        return { customGrocery: g }
      }),
      addGrocerySection: (section) => set((s) => {
        const g = deepClone(s.customGrocery || defaultGrocery)
        g.push(section)
        return { customGrocery: g }
      }),
      deleteGrocerySection: (sectionIdx) => set((s) => {
        const g = deepClone(s.customGrocery || defaultGrocery)
        g.splice(sectionIdx, 1)
        return { customGrocery: g }
      }),

      // === Meal mutations ===
      updateMeal: (mealIdx, data) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        Object.assign(m[mealIdx], data)
        return { customMeals: m }
      }),
      addMeal: (meal) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        m.push(meal)
        return { customMeals: m }
      }),
      deleteMeal: (mealIdx) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        m.splice(mealIdx, 1)
        return { customMeals: m }
      }),
      updateMealItem: (mealIdx, itemIdx, data) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        Object.assign(m[mealIdx].items[itemIdx], data)
        return { customMeals: m }
      }),
      addMealItem: (mealIdx, item) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        m[mealIdx].items.push(item)
        return { customMeals: m }
      }),
      deleteMealItem: (mealIdx, itemIdx) => set((s) => {
        const m = deepClone(s.customMeals || defaultMeals)
        m[mealIdx].items.splice(itemIdx, 1)
        return { customMeals: m }
      }),
      updateMacros: (macros) => set({ customMacros: macros }),
      updateCheatMeal: (idx, data) => set((s) => {
        const c = deepClone(s.customCheatMeals || defaultCheatMeals)
        Object.assign(c[idx], data)
        return { customCheatMeals: c }
      }),
      addCheatMeal: (meal) => set((s) => {
        const c = deepClone(s.customCheatMeals || defaultCheatMeals)
        c.push(meal)
        return { customCheatMeals: c }
      }),
      deleteCheatMeal: (idx) => set((s) => {
        const c = deepClone(s.customCheatMeals || defaultCheatMeals)
        c.splice(idx, 1)
        return { customCheatMeals: c }
      }),

      // === Supplement mutations ===
      updateSupplement: (idx, data) => set((s) => {
        const sp = deepClone(s.customSupplements || defaultSupplements)
        Object.assign(sp[idx], data)
        return { customSupplements: sp }
      }),
      addSupplement: (supp) => set((s) => {
        const sp = deepClone(s.customSupplements || defaultSupplements)
        sp.push(supp)
        return { customSupplements: sp }
      }),
      deleteSupplement: (idx) => set((s) => {
        const sp = deepClone(s.customSupplements || defaultSupplements)
        sp.splice(idx, 1)
        return { customSupplements: sp }
      }),

      // === Schedule mutations ===
      updateScheduleDay: (level, dayIdx, type) => set((s) => {
        const w = deepClone(s.customWorkouts || defaultWorkouts)
        w[level].schedule[dayIdx] = type
        return { customWorkouts: w }
      }),
      updatePrepItem: (idx, text) => set((s) => {
        const p = [...(s.customPrepChecklist || defaultPrepChecklist)]
        p[idx] = text
        return { customPrepChecklist: p }
      }),
      addPrepItem: (text) => set((s) => {
        const p = [...(s.customPrepChecklist || defaultPrepChecklist)]
        p.push(text)
        return { customPrepChecklist: p }
      }),
      deletePrepItem: (idx) => set((s) => {
        const p = [...(s.customPrepChecklist || defaultPrepChecklist)]
        p.splice(idx, 1)
        return { customPrepChecklist: p }
      }),

      // Switch to Javad's plan (resets all custom data to defaults)
      switchToJavadPlan: () => set({
        planMode: 'javad',
        customWorkouts: null,
        customGrocery: null,
        customMeals: null,
        customMacros: null,
        customCheatMeals: null,
        customSupplements: null,
        customSkipList: null,
        customPrepChecklist: null,
        customSchedule: null,
      }),

      // Switch back to custom (keeps current custom data or starts fresh)
      switchToCustomPlan: () => set({ planMode: 'custom' }),

      // === Reset to defaults ===
      resetTab: (tab) => {
        const resets = {
          workout: { customWorkouts: null },
          grocery: { customGrocery: null },
          meals: { customMeals: null, customMacros: null, customCheatMeals: null },
          supps: { customSupplements: null, customSkipList: null },
          schedule: { customPrepChecklist: null },
        }
        set(resets[tab] || {})
      },

      // === Workout session state (not persisted — see partialize) ===
      curDay: 0,
      curEx: 0,
      curSet: 1,
      resting: false,
      workoutActive: false,
      showFinisher: false,
      showComplete: false,

      startWorkout: (dayIdx) => set({
        curDay: dayIdx, curEx: 0, curSet: 1,
        resting: false, workoutActive: true,
        showFinisher: false, showComplete: false,
      }),
      nextSet: () => set((s) => ({ curSet: s.curSet + 1 })),
      nextExercise: () => set((s) => ({ curEx: s.curEx + 1, curSet: 1, resting: false })),
      setResting: (v) => set({ resting: v }),
      setShowFinisher: (v) => set({ showFinisher: v }),
      setShowComplete: (v) => set({ showComplete: v }),
      closeWorkout: () => set({
        workoutActive: false, showFinisher: false, showComplete: false, resting: false,
      }),

      // Grocery checked state
      groceryChecked: {},
      toggleGrocery: (key) => set((s) => ({
        groceryChecked: { ...s.groceryChecked, [key]: !s.groceryChecked[key] }
      })),
      resetGrocery: () => set({ groceryChecked: {} }),
    }),
    {
      name: 'fitj-store',
      partialize: (state) => ({
        profile: state.profile,
        planMode: state.planMode,
        level: state.level,
        customWorkouts: state.customWorkouts,
        customGrocery: state.customGrocery,
        customMeals: state.customMeals,
        customMacros: state.customMacros,
        customCheatMeals: state.customCheatMeals,
        customSupplements: state.customSupplements,
        customSkipList: state.customSkipList,
        customPrepChecklist: state.customPrepChecklist,
        customSchedule: state.customSchedule,
        groceryChecked: state.groceryChecked,
      }),
    }
  )
)

export default useAppStore
