# CLAUDE.md — fitJ — App Build Guide

> **What this document is:** A complete developer brief extracted from your existing `index.html` prototype. Give this file to Claude (or any AI coding assistant) at the start of any session to rebuild, extend, or convert the app without needing to re-explain anything.

---

## 1. Project Overview

| Field | Value |
|---|---|
| **App name** | fitJ |
| **Type** | Mobile-first PWA (Progressive Web App) |
| **User** | Single user (personal fitness tracker) |
| **Platform target** | iPhone + Android browser, installable as home-screen app |
| **Stack (current)** | Vanilla HTML + CSS + JS, single file, zero dependencies |
| **Storage (current)** | `localStorage` only (weight tracker data) |
| **Goal** | Convert prototype into a production app or website |

---

## 2. Core Feature Inventory

The app has **6 tabs** (bottom tab bar):

### Tab 1 — 💪 Workout
- **Level selector** — 3 levels: Beginner (3 days, Full Body), Intermediate (4 days, Upper/Lower), Advanced (5 days, PPL+UL)
- **Week strip** — 7-day grid showing which days are gym / active / rest
- **Day cards** — one card per workout day with: emoji, day label, workout name, exercise count, a Start button, and a collapsible exercise preview list
- **Full-screen exercise overlay** — triggered by Start button; walks through each exercise one by one with:
  - Progress dots (one per exercise)
  - Exercise name, emoji, form note, sets × reps chip, weight chip, rest time chip
  - YouTube tutorial link button
  - Set tracker circles (shows current/done/pending sets)
  - Compact rest timer with countdown bar and skip button
  - Action button: "Done ✓ Set N of N" → advances set; "Next Exercise →" after all sets done
- **Finisher overlay** — after last exercise: incline treadmill walk prompt (20 min, 12% incline, 3–3.5 km/h, ~180 kcal)
- **Complete overlay** — workout summary (exercises count, sets, ~kcal, motivational message)

### Tab 2 — 🛒 Grocery
- Sectioned checklist (tap to tick/cross-out)
- Sections: Protein & Dairy, Vegetables & Produce, Nuts & Pantry, Condiments, Supplements
- Each item has: name, quantity/frequency, where to buy in Malaysia (Jaya Grocer, Giant, AEON, etc.)
- Reset all button
- Malaysia-specific: Baker's Cottage chicken, bayam, alpukat, Sambal Garing Che Nor, ACV (Bragg's), Himalayan salt

### Tab 3 — 🍽️ Meals
- Daily macro summary bar (Calories / Protein / Fat / Net Carbs)
- **Keto meal plan** — ~1,780 kcal, ~188g protein, ~86g fat, <25g net carbs
- Meals on a timeline (6:30am → 9pm):
  - Morning Protocol (ACV, salt, creatine)
  - Breakfast (eggs, avocado, sambal)
  - Mid-Morning Shake (whey protein)
  - Lunch (½ Baker's Cottage chicken, bayam, almonds)
  - Afternoon Shake (whey protein)
  - Dinner (½ Baker's Cottage chicken, Greek yogurt)
  - Evening (cheese, magnesium)
- Each meal card is collapsible (tap header to expand)
- Shows per-item macros and tips
- **Post-Keto Exit Plan section** — reverse diet guide (weeks 1–4 + maintenance)
- **Cheat Meal section** — 2×/week, Malaysian food ideas (nasi lemak, roti canai, char kuey teow, satay)

### Tab 4 — 💊 Supplements
- Already-using vs recommended badges
- Items: Whey Protein, Creatine Monohydrate, Electrolytes, Vitamin D3+K2, Fish Oil, Kopi O (pre-workout)
- Where to buy in Malaysia (Guardian, Watson's, Lazada, Myprotein.com.my, Burpee.com.my)
- Warn box: skip fat burners, BCAAs, slimming pills, detox teas

### Tab 5 — 🗓️ Schedule
- Full week breakdown (Mon–Sun) with icons, workout name, subtitle
- Sunday prep checklist (Baker's Cottage chickens, hard-boil eggs, portion veg, bag almonds, etc.)
- Active day NEAT burn note (300–500 kcal Sat/Sun)

### Tab 6 — ⚖️ Weight Tracker
- Log daily weight (kg) with date label
- Stats: Current / Start / Change / Days count
- SVG line chart with gradient fill
- Trend tip (trending down/up/holding)
- History list (last 20 entries, with day-over-day diff, delete button)
- Clear all button
- Data stored in `localStorage` key `myfit_bw_v1`

---

## 3. Design System

### Colour Tokens
```css
--bg:      #0f0f13   /* page background */
--card:    #1c1c24   /* card surface */
--card2:   #242430   /* secondary surface / note bg */
--border:  #2a2a38   /* borders */
--accent:  #7c5cfc   /* primary purple */
--accent2: #e63462   /* pink/red gradient pair */
--green:   #22c55e   /* success / active */
--yellow:  #facc15   /* calories / warning */
--blue:    #60a5fa   /* weight / info */
--text:    #f0f0f8   /* body text */
--muted:   #7878a0   /* secondary text */
--r:       14px      /* border radius */
```

### Layout
- **Shell**: `display:flex; flex-direction:column; height:100dvh`
- **Header** (`--hdr: 52px`) — fixed top, gradient `#1a0a2e → #0f0f13`
- **Content** — `flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch`
- **Tab bar** (`--tab: 62px`) — fixed bottom, `background:#141420`
- Safe area insets used: `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`

### Typography
- Font stack: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif`
- Heading sizes: `0.95rem` (panel title), `1.15rem` (app name), `1.35rem` (exercise name)
- Body: `0.8–0.86rem`; Meta: `0.62–0.74rem`

### Component Patterns
- **Badges** (header): `border-radius:99px`, coloured bg + border + text sets (purple/green/red/yellow)
- **Cards** (`.day-card`, `.mc`): `background:var(--card); border:1px solid var(--border); border-radius:var(--r)`
- **Chips** (sets/weight/rest): `border-radius:99px; padding:5px 11px` — 3 colour variants
- **Action button**: full-width, `min-height:56px`, gradient background, `border-radius:var(--r)`
- **Rest timer**: border `2px solid var(--accent)`, large countdown number, progress bar
- **Set circles**: 40×40px circles, states: default / current (accent border) / done (green fill + ✓)

---

## 4. Data Structures

### Workout Object
```js
{
  dayLabel: 'Monday — Day 1',   // display label
  name: 'Upper Push',            // workout name
  emoji: '🏋️',
  totalSets: 19,                 // total working sets (for complete overlay)
  exercises: [Exercise]
}
```

### Exercise Object
```js
{
  name: 'Dumbbell Bench Press',
  emoji: '💪',
  note: 'Form cue text…',       // shown in exercise card
  sets: 4,
  reps: '8–10',
  weight: '15–22 kg/hand',      // null for warmup/cooldown
  rest: 90,                      // seconds; 0 = no rest timer
  isWarmup: true,                // skips set tracking, shows "Done — Next Exercise"
  yt: 'https://youtube.com/…'   // YouTube search URL for tutorial
}
```

### Weight Entry (localStorage)
```js
// key: 'myfit_bw_v1'
// value: JSON array
[
  { date: 'YYYY-MM-DD', weight: 68.5 },
  ...
]
```

---

## 5. Workout Programmes

### Intermediate (default, 4 days/week — Upper/Lower split)
| Day | Name | Key Exercises |
|---|---|---|
| Monday | Upper Push | DB Bench Press 4×8–10, Incline Press 3×10–12, Shoulder Press 3×10–12, Lateral Raises 3×12–15, OHT Extension 3×12–15 |
| Tuesday | Lower — Quads | Goblet Squat 4×10–12, RDL 3×10–12, Reverse Lunges 3×10ea, Step-Ups 3×10ea, Calf Raises 3×15–20 |
| Thursday | Upper Pull | Bent-Over Row 4×8–10, SA Row 3×10–12, Rear Delt Fly 3×12–15, Bicep Curl 3×12–15, Hammer Curl 3×12–15 |
| Friday | Lower — Glutes | Hip Thrust 4×12–15, Sumo Squat 3×12, SL RDL 3×10ea, Curtsy Lunge 3×10ea, Plank 3×45s |

Each day: warm-up (5 min) + 5 working exercises + cooldown stretch.  
Finisher: 20-min incline treadmill walk (12%, 3–3.5 km/h) after every session.

### Beginner (3 days — Full Body, data structure same, different exercises)
### Advanced (5 days — PPL+UL, data structure same)

---

## 6. Keto Meal Plan Summary

| Time | Meal | ~kcal | Key Macros |
|---|---|---|---|
| 6:30am | Morning Protocol (ACV + salt + creatine) | ~10 | — |
| 7:00am | Breakfast: 3 eggs + ½ avocado + sambal + multivit | ~380 | 21g P, 26g F, 3.5g C |
| 10:00am | Whey shake | ~140 | 25g P, 3g F, 3g C |
| 1:00pm | Lunch: ½ Baker's chicken + bayam + 20 almonds | ~510 | 57g P, 27g F, 5g C |
| 4:00pm | Whey shake | ~140 | 25g P, 3g F, 3g C |
| 7:30pm | Dinner: ½ Baker's chicken + Greek yogurt (120g) + ½ avocado | ~560 | 60g P, 27g F, 9g C |
| 9:00pm | Cheese string + magnesium | ~70 | — |
| **Total** | | **~1,780** | **~188g P / ~86g F / ~24g C** |

---

## 7. State & Logic Summary

```
App state:
  curDay    — index into activeSessionWorkouts[]
  curEx     — index into day.exercises[]
  curSet    — current set number (1-based)
  resting   — boolean
  restIv    — setInterval handle
  restTotal — total rest seconds for current timer
  restLeft  — remaining rest seconds

Flow:
  switchTab(name) → shows/hides panels, resets scroll
  switchLevel(level) → sets activeSessionWorkouts, re-renders workout list
  startWorkout(idx) → sets curDay, curEx=0, curSet=1, shows ex-overlay, calls renderExercise()
  renderExercise() → draws dots, card, chips, set circles, button label
  handleAction() → advances set or calls advance()
  advance() → curEx++; if done → show fin-overlay; else renderExercise() + 60s prep rest
  startRest(secs, label) → shows rest-box, starts countdown, calls renderBtn on finish
  skipRest() → clears interval, hides rest-box
  showComplete() → hides fin-overlay, shows cp-overlay with stats
  closeOverlays() → hides all overlays, clears rest timer
  logWeight() → validates, saves to localStorage, calls renderWeightTracker()
  renderWeightTracker() → updates stats, draws SVG chart, renders history list
  drawBWChart(entries) → SVG path + area gradient + dot markers
  toggleMeal(id) → toggles .open on meal card
  toggleGrocery(el) → toggles .checked on grocery item
  beep() → Web Audio API 3-note chime (880→1100→1320 Hz)
```

---

## 8. Improvements To Build

These are the recommended upgrades when converting to a proper app/website:

### 8.1 Framework Upgrade
- **Recommended**: React + Vite (fast dev) or Next.js (if you want a URL-based website)
- Move each tab into its own component: `WorkoutTab`, `GroceryTab`, `MealTab`, `SuppsTab`, `ScheduleTab`, `WeightTab`
- Move overlays into their own components: `ExerciseOverlay`, `FinisherOverlay`, `CompleteOverlay`
- State management: Zustand (lightweight) or React Context

### 8.2 Persistence & Sync
- Replace `localStorage` with **IndexedDB** (via `idb` library) for larger datasets
- Add **cloud sync** (Supabase free tier or Firebase) so data survives phone changes
- Sync: weight entries, workout completion history, grocery checked state, current level preference

### 8.3 AI Coach Tab (New Feature)
- Add a 7th tab: **🤖 AI Coach**
- Use Claude API (`claude-sonnet-4-5` model) for a chat interface
- Pre-load system prompt with the user's full context (keto plan, current programme, weight trend)
- Suggested prompts: "What should I eat post-workout?", "My weight stalled — what do I change?", "Give me a harder version of today's workout"
- Stream responses for instant feel

### 8.4 Workout History & Progress Tracking
- Log each completed workout with: date, day name, duration, exercises completed
- Store weights used per exercise per session (so user can beat them next week)
- Show "Last time you did X kg" inside exercise overlay
- Weekly volume charts per muscle group

### 8.5 Notifications (PWA)
- Web Push notifications for: workout reminders (Mon/Tue/Thu/Fri morning), daily weight log reminder (7am), supplement reminders (6:30am creatine, 9pm magnesium)
- Use `service-worker.js` + Web Push API

### 8.6 Offline Support (PWA)
- Add `manifest.json` for home-screen install
- Cache all assets with service worker (already partially structured for this)
- Works with no internet after first load

### 8.7 Customisation
- Allow editing exercise weights (user logs actual weight used, not just the guide range)
- Allow adding custom grocery items
- Allow adjusting meal macros / swapping food items
- Level-specific meal cal targets (beginner = less deficit, advanced = maintenance)

### 8.8 UI Polish
- Haptic feedback on action button (Vibration API: `navigator.vibrate(20)`)
- Smooth tab transition animations
- Skeleton loading states
- Dark/light mode toggle (currently dark-only)
- Swipe gestures between tabs (touch events)

---

## 9. File Structure (Recommended)

```
fitj/
├── public/
│   ├── manifest.json          # PWA manifest
│   └── service-worker.js      # Offline caching
├── src/
│   ├── data/
│   │   ├── workouts.js        # All 3 level workout programmes
│   │   ├── meals.js           # Meal plan data
│   │   ├── grocery.js         # Grocery list data
│   │   └── supplements.js     # Supplement data
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TabBar.jsx
│   │   ├── WorkoutTab/
│   │   │   ├── index.jsx
│   │   │   ├── LevelSelector.jsx
│   │   │   ├── WeekStrip.jsx
│   │   │   ├── DayCard.jsx
│   │   │   └── ExerciseOverlay.jsx
│   │   ├── GroceryTab/
│   │   ├── MealTab/
│   │   ├── SuppsTab/
│   │   ├── ScheduleTab/
│   │   └── WeightTab/
│   ├── hooks/
│   │   ├── useWorkoutState.js # curDay/curEx/curSet/resting logic
│   │   ├── useRestTimer.js    # countdown interval logic
│   │   └── useWeightData.js   # localStorage CRUD + chart data
│   ├── store/
│   │   └── useAppStore.js     # Zustand global state
│   ├── App.jsx
│   └── main.jsx
├── CLAUDE.md                  # ← this file
└── package.json
```

---

## 10. Quick-Start Prompts for Claude

Copy-paste these to start specific build tasks:

**"Build the full app shell"**
> Read CLAUDE.md. Build a React + Vite app with the 6-tab mobile shell (Header, TabBar, 6 panel components) using the exact design tokens from Section 3. No content yet — just the navigation structure working.

**"Build the Workout tab"**
> Read CLAUDE.md Section 2 (Tab 1) and Section 5. Build the WorkoutTab component with LevelSelector, WeekStrip, DayCard list, and the full ExerciseOverlay with set tracker, rest timer, and action button. Use the workout data from Section 5.

**"Build the Weight Tracker"**
> Read CLAUDE.md Section 2 (Tab 6). Build the WeightTab component with the log form, stats row, SVG line chart (gradient fill, dot markers), trend tip, and history list. Persist to localStorage key `myfit_bw_v1`.

**"Add the AI Coach tab"**
> Read CLAUDE.md Section 8.3. Add a 7th tab (🤖 AI) with a Claude-powered chat interface. Pre-load the system prompt with the keto plan and workout programme from CLAUDE.md. Use streaming responses.

**"Convert to PWA"**
> Read CLAUDE.md Sections 8.5 and 8.6. Add manifest.json, service-worker.js with offline caching, and Web Push notification setup for workout and supplement reminders.

---

## 11. Context: About the User

- **Location**: Petaling Jaya, Selangor, Malaysia
- **Goal**: Body recomposition (fat loss + muscle retention)
- **Diet**: Ketogenic (<25g net carbs/day)
- **Equipment**: Dumbbells + adjustable bench (home or gym)
- **Schedule**: Mon/Tue/Thu/Fri gym, Sat/Sun active recovery
- **Current supplements**: Creatine (6:30am), Multivitamin (breakfast), Magnesium (9pm), ACV (morning), Whey Protein (2×/day)
- **Target foods**: Baker's Cottage chicken, eggs, avocado, Greek yogurt, almonds, bayam, sambal garing
- **Shopping**: Jaya Grocer, Village Grocer, Giant, AEON, Cold Storage (Petaling Jaya area)

---

*Last updated from: `index.html` prototype · Single-file vanilla JS PWA*
