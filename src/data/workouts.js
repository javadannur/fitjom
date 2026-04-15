const warmup = {
  name: 'Warm-Up', emoji: '🔥',
  note: '5 minutes light cardio + dynamic stretches',
  sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true,
  yt: 'https://www.youtube.com/results?search_query=5+minute+warm+up+before+weights'
}

const cooldown = {
  name: 'Cool-Down Stretch', emoji: '🧘',
  note: 'Hold each stretch 20–30 seconds. Focus on worked muscles.',
  sets: 1, reps: '5 min', weight: null, rest: 0, isWarmup: true,
  yt: 'https://www.youtube.com/results?search_query=5+minute+cool+down+stretch+after+weights'
}

export const workouts = {
  beginner: {
    label: 'Beginner',
    subtitle: '3 days · Full Body',
    days: [3],
    schedule: ['gym','rest','gym','rest','gym','rest','rest'],
    workouts: [
      {
        dayLabel: 'Monday — Day 1', name: 'Full Body A', emoji: '💪', totalSets: 15,
        exercises: [
          warmup,
          { name: 'Goblet Squat', emoji: '🦵', note: 'Chest up, push knees out over toes.', sets: 3, reps: '10–12', weight: '10–15 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=goblet+squat+dumbbell+form' },
          { name: 'Dumbbell Bench Press', emoji: '💪', note: 'Feet flat, arch back slightly, press up and together.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
          { name: 'Bent-Over Row', emoji: '🏋️', note: 'Hinge at hips, pull to lower chest, squeeze shoulder blades.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
          { name: 'Shoulder Press', emoji: '🙆', note: 'Press straight up, don\'t flare elbows too wide.', sets: 3, reps: '10–12', weight: '8–12 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
          { name: 'Plank', emoji: '🧱', note: 'Keep body straight, squeeze glutes and core.', sets: 3, reps: '30–45s', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=plank+form+guide' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Wednesday — Day 2', name: 'Full Body B', emoji: '🔥', totalSets: 15,
        exercises: [
          warmup,
          { name: 'Romanian Deadlift', emoji: '🦵', note: 'Soft knees, hinge at hips, feel hamstring stretch.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+form' },
          { name: 'Incline Dumbbell Press', emoji: '💪', note: '30° incline, press up and slightly together.', sets: 3, reps: '10–12', weight: '10–15 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=incline+dumbbell+press+form' },
          { name: 'Single-Arm Row', emoji: '🏋️', note: 'One knee on bench, pull to hip, squeeze lat.', sets: 3, reps: '10 each', weight: '12–18 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form' },
          { name: 'Lateral Raises', emoji: '🙆', note: 'Slight bend in elbow, raise to shoulder height.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+form' },
          { name: 'Bicep Curl', emoji: '💪', note: 'Keep elbows pinned, full range of motion.', sets: 3, reps: '12–15', weight: '8–12 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+bicep+curl+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Friday — Day 3', name: 'Full Body C', emoji: '⚡', totalSets: 15,
        exercises: [
          warmup,
          { name: 'Reverse Lunges', emoji: '🦵', note: 'Step back, lower knee toward floor, push through front heel.', sets: 3, reps: '10 each', weight: '10–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+reverse+lunge+form' },
          { name: 'Dumbbell Floor Press', emoji: '💪', note: 'Lie on floor, press up, elbows touch floor each rep.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+floor+press+form' },
          { name: 'Face Pulls (Band)', emoji: '🏋️', note: 'Pull to face height, squeeze rear delts.', sets: 3, reps: '15', weight: 'Band', rest: 60, yt: 'https://www.youtube.com/results?search_query=face+pulls+band+form' },
          { name: 'Tricep Overhead Extension', emoji: '💪', note: 'Keep elbows close to head, extend fully.', sets: 3, reps: '12–15', weight: '8–12 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+tricep+overhead+extension+form' },
          { name: 'Calf Raises', emoji: '🦵', note: 'Full range, pause at top, slow negative.', sets: 3, reps: '15–20', weight: '15–20 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=standing+calf+raise+form' },
          cooldown,
        ]
      }
    ]
  },

  intermediate: {
    label: 'Intermediate',
    subtitle: '4 days · Upper/Lower',
    days: [4],
    schedule: ['gym','gym','rest','gym','gym','rest','rest'],
    workouts: [
      {
        dayLabel: 'Monday — Day 1', name: 'Upper Push', emoji: '🏋️', totalSets: 19,
        exercises: [
          warmup,
          { name: 'Dumbbell Bench Press', emoji: '💪', note: 'Feet flat, slight arch. Lower to chest, press up.', sets: 4, reps: '8–10', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
          { name: 'Incline Dumbbell Press', emoji: '💪', note: '30° incline. Press up and slightly inward.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=incline+dumbbell+press+form' },
          { name: 'Shoulder Press', emoji: '🙆', note: 'Seated or standing. Press overhead, don\'t lean back.', sets: 3, reps: '10–12', weight: '10–15 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
          { name: 'Lateral Raises', emoji: '🙆', note: 'Slight elbow bend, raise to shoulder height, control down.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+form' },
          { name: 'Overhead Tricep Extension', emoji: '💪', note: 'Keep elbows close to head, extend fully at top.', sets: 3, reps: '12–15', weight: '10–14 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+overhead+tricep+extension+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Tuesday — Day 2', name: 'Lower — Quads', emoji: '🦵', totalSets: 19,
        exercises: [
          warmup,
          { name: 'Goblet Squat', emoji: '🦵', note: 'Hold DB at chest, squat deep, push knees out.', sets: 4, reps: '10–12', weight: '16–24 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=goblet+squat+dumbbell+form' },
          { name: 'Romanian Deadlift', emoji: '🦵', note: 'Soft knees, hinge at hips, feel hamstring stretch.', sets: 3, reps: '10–12', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+form' },
          { name: 'Reverse Lunges', emoji: '🦵', note: 'Step back, front knee tracks over toe, push through heel.', sets: 3, reps: '10 each', weight: '10–16 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+reverse+lunge+form' },
          { name: 'Step-Ups', emoji: '🦵', note: 'Drive through top foot, don\'t push off back leg.', sets: 3, reps: '10 each', weight: '10–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+step+up+form' },
          { name: 'Calf Raises', emoji: '🦵', note: 'Full range, pause at top, slow 2-sec negative.', sets: 3, reps: '15–20', weight: '15–20 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=standing+calf+raise+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Thursday — Day 3', name: 'Upper Pull', emoji: '🏋️', totalSets: 19,
        exercises: [
          warmup,
          { name: 'Bent-Over Row', emoji: '🏋️', note: 'Hinge 45°, pull to lower chest, squeeze shoulder blades.', sets: 4, reps: '8–10', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
          { name: 'Single-Arm Row', emoji: '🏋️', note: 'One hand on bench, pull to hip, full stretch at bottom.', sets: 3, reps: '10–12 each', weight: '14–20 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form' },
          { name: 'Rear Delt Fly', emoji: '🙆', note: 'Bent over, arms out to sides, squeeze rear delts.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=rear+delt+fly+dumbbell+form' },
          { name: 'Bicep Curl', emoji: '💪', note: 'Keep elbows pinned at sides, full range, squeeze at top.', sets: 3, reps: '12–15', weight: '10–14 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+bicep+curl+form' },
          { name: 'Hammer Curl', emoji: '💪', note: 'Neutral grip, elbows stay still, control the negative.', sets: 3, reps: '12–15', weight: '10–14 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+hammer+curl+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Friday — Day 4', name: 'Lower — Glutes', emoji: '🍑', totalSets: 19,
        exercises: [
          warmup,
          { name: 'Hip Thrust', emoji: '🍑', note: 'Back on bench, drive hips up, squeeze glutes hard at top.', sets: 4, reps: '12–15', weight: '20–30 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+hip+thrust+form' },
          { name: 'Sumo Squat', emoji: '🦵', note: 'Wide stance, toes out, hold DB between legs, squat deep.', sets: 3, reps: '12', weight: '16–24 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+sumo+squat+form' },
          { name: 'Single-Leg RDL', emoji: '🦵', note: 'One leg back, hinge at hip, keep back straight.', sets: 3, reps: '10 each', weight: '10–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+leg+romanian+deadlift+form' },
          { name: 'Curtsy Lunge', emoji: '🦵', note: 'Step behind and across, lower knee, push back up.', sets: 3, reps: '10 each', weight: '8–12 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+curtsy+lunge+form' },
          { name: 'Plank', emoji: '🧱', note: 'Straight line from head to heels. Squeeze everything.', sets: 3, reps: '45s', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=plank+form+guide' },
          cooldown,
        ]
      }
    ]
  },

  advanced: {
    label: 'Advanced',
    subtitle: '5 days · PPL + UL',
    days: [5],
    schedule: ['gym','gym','gym','rest','gym','gym','rest'],
    workouts: [
      {
        dayLabel: 'Monday — Day 1', name: 'Push', emoji: '💪', totalSets: 22,
        exercises: [
          warmup,
          { name: 'Dumbbell Bench Press', emoji: '💪', note: 'Control the negative, explosive press.', sets: 4, reps: '6–8', weight: '20–28 kg/hand', rest: 120, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
          { name: 'Incline Dumbbell Press', emoji: '💪', note: '30° incline for upper chest focus.', sets: 4, reps: '8–10', weight: '16–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=incline+dumbbell+press+form' },
          { name: 'Shoulder Press', emoji: '🙆', note: 'Strict form, no leg drive.', sets: 4, reps: '8–10', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
          { name: 'Lateral Raises', emoji: '🙆', note: 'Controlled reps, pause at top.', sets: 4, reps: '12–15', weight: '6–10 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+form' },
          { name: 'Overhead Tricep Extension', emoji: '💪', note: 'Full stretch at bottom, lock out at top.', sets: 3, reps: '12–15', weight: '12–16 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+overhead+tricep+extension+form' },
          { name: 'Tricep Kickback', emoji: '💪', note: 'Upper arm parallel to floor, extend fully.', sets: 3, reps: '12–15', weight: '6–10 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=tricep+kickback+dumbbell+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Tuesday — Day 2', name: 'Pull', emoji: '🏋️', totalSets: 22,
        exercises: [
          warmup,
          { name: 'Bent-Over Row', emoji: '🏋️', note: 'Heavy rows, strict form, full ROM.', sets: 4, reps: '6–8', weight: '18–26 kg/hand', rest: 120, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
          { name: 'Single-Arm Row', emoji: '🏋️', note: 'Pull to hip, squeeze lat hard.', sets: 4, reps: '8–10 each', weight: '16–22 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form' },
          { name: 'Rear Delt Fly', emoji: '🙆', note: 'Bent over, controlled movement.', sets: 4, reps: '12–15', weight: '6–10 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=rear+delt+fly+dumbbell+form' },
          { name: 'Bicep Curl', emoji: '💪', note: 'Strict curls, no swinging.', sets: 3, reps: '10–12', weight: '12–16 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+bicep+curl+form' },
          { name: 'Hammer Curl', emoji: '💪', note: 'Neutral grip, builds brachialis.', sets: 3, reps: '10–12', weight: '12–16 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+hammer+curl+form' },
          { name: 'Reverse Curl', emoji: '💪', note: 'Overhand grip, works forearms.', sets: 4, reps: '12–15', weight: '8–12 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+reverse+curl+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Wednesday — Day 3', name: 'Legs', emoji: '🦵', totalSets: 22,
        exercises: [
          warmup,
          { name: 'Goblet Squat', emoji: '🦵', note: 'Deep squat, heavy DB.', sets: 4, reps: '8–10', weight: '20–30 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=goblet+squat+dumbbell+form' },
          { name: 'Romanian Deadlift', emoji: '🦵', note: 'Heavy RDLs, full hamstring stretch.', sets: 4, reps: '8–10', weight: '18–26 kg/hand', rest: 120, yt: 'https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+form' },
          { name: 'Walking Lunges', emoji: '🦵', note: 'Big steps, control the descent.', sets: 3, reps: '12 each', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+walking+lunge+form' },
          { name: 'Hip Thrust', emoji: '🍑', note: 'Heavy, squeeze hard at top.', sets: 4, reps: '12–15', weight: '24–36 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+hip+thrust+form' },
          { name: 'Calf Raises', emoji: '🦵', note: 'Slow, full ROM, hold at top.', sets: 4, reps: '15–20', weight: '18–24 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=standing+calf+raise+form' },
          { name: 'Plank', emoji: '🧱', note: 'Weighted or extended hold.', sets: 3, reps: '60s', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=plank+form+guide' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Friday — Day 4', name: 'Upper', emoji: '💪', totalSets: 20,
        exercises: [
          warmup,
          { name: 'Dumbbell Bench Press', emoji: '💪', note: 'Moderate weight, focus on mind-muscle.', sets: 3, reps: '10–12', weight: '16–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
          { name: 'Bent-Over Row', emoji: '🏋️', note: 'Pull to lower chest, squeeze.', sets: 3, reps: '10–12', weight: '14–20 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
          { name: 'Shoulder Press', emoji: '🙆', note: 'Strict press, full lockout.', sets: 3, reps: '10–12', weight: '10–16 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
          { name: 'Lateral Raises', emoji: '🙆', note: 'Light weight, slow and controlled.', sets: 3, reps: '15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+form' },
          { name: 'Bicep Curl', emoji: '💪', note: 'Pump set, full range.', sets: 3, reps: '12–15', weight: '10–14 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+bicep+curl+form' },
          { name: 'Overhead Tricep Extension', emoji: '💪', note: 'Full stretch, controlled reps.', sets: 2, reps: '15', weight: '10–14 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+overhead+tricep+extension+form' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Saturday — Day 5', name: 'Lower', emoji: '🦵', totalSets: 20,
        exercises: [
          warmup,
          { name: 'Sumo Squat', emoji: '🦵', note: 'Wide stance, deep squat.', sets: 4, reps: '10–12', weight: '18–26 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+sumo+squat+form' },
          { name: 'Single-Leg RDL', emoji: '🦵', note: 'Balance work + hamstring stretch.', sets: 3, reps: '10 each', weight: '12–16 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+leg+romanian+deadlift+form' },
          { name: 'Bulgarian Split Squat', emoji: '🦵', note: 'Rear foot elevated, deep stretch.', sets: 3, reps: '10 each', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bulgarian+split+squat+form' },
          { name: 'Glute Bridge', emoji: '🍑', note: 'Shoulders on floor, drive hips up.', sets: 3, reps: '15', weight: '20–28 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+glute+bridge+form' },
          { name: 'Calf Raises', emoji: '🦵', note: 'Slow negatives, full ROM.', sets: 4, reps: '15–20', weight: '16–22 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=standing+calf+raise+form' },
          { name: 'Dead Bug', emoji: '🧱', note: 'Core stability, opposite arm/leg extend.', sets: 3, reps: '10 each', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=dead+bug+exercise+form' },
          cooldown,
        ]
      }
    ]
  },

  hyrox: {
    label: 'Hyrox',
    subtitle: '4 days · Race Prep',
    days: [4],
    schedule: ['gym','gym','rest','gym','rest','gym','rest'],
    workouts: [
      {
        dayLabel: 'Monday — Day 1', name: 'Strength + Sled', emoji: '🏃', totalSets: 20,
        exercises: [
          warmup,
          { name: 'Barbell Back Squat', emoji: '🦵', note: 'Heavy compound. Builds race-day leg power.', sets: 4, reps: '6–8', weight: '60–100 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+back+squat+form' },
          { name: 'Walking Lunges (DB)', emoji: '🦵', note: 'Mimics sled push stance. Big steps.', sets: 3, reps: '12 each', weight: '14–20 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+walking+lunge+form' },
          { name: 'Sled Push', emoji: '🏃', note: 'Low stance, drive through legs. If no sled, do wall sits 60s.', sets: 4, reps: '25m', weight: '60–100 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=sled+push+form+hyrox' },
          { name: 'Farmers Carry', emoji: '🏋️', note: 'Heavy DBs, walk with tight core. Grip endurance.', sets: 3, reps: '40m', weight: '24–32 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=farmers+carry+form' },
          { name: 'Burpee Broad Jumps', emoji: '🔥', note: 'Burpee + jump forward. Race simulation.', sets: 3, reps: '8', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=burpee+broad+jump+form' },
          { name: 'Plank', emoji: '🧱', note: 'Core endurance for race day.', sets: 3, reps: '60s', weight: null, rest: 45, yt: 'https://www.youtube.com/results?search_query=plank+form+guide' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Tuesday — Day 2', name: 'Run + Row Intervals', emoji: '🚣', totalSets: 12,
        exercises: [
          warmup,
          { name: 'Rowing Intervals', emoji: '🚣', note: '1km rows with 2 min rest. Race pace or faster.', sets: 4, reps: '1000m', weight: null, rest: 120, yt: 'https://www.youtube.com/results?search_query=rowing+machine+technique+hyrox' },
          { name: 'Run Intervals', emoji: '🏃', note: '400m repeats at 5K pace. Recover 90s between.', sets: 4, reps: '400m', weight: null, rest: 90, yt: 'https://www.youtube.com/results?search_query=running+intervals+training' },
          { name: 'Wall Balls', emoji: '🏀', note: 'Squat + throw to target. Full body cardio.', sets: 4, reps: '15', weight: '6–9 kg ball', rest: 60, yt: 'https://www.youtube.com/results?search_query=wall+ball+form+hyrox' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Thursday — Day 3', name: 'Upper + Sandbag', emoji: '💪', totalSets: 21,
        exercises: [
          warmup,
          { name: 'Dumbbell Bench Press', emoji: '💪', note: 'Push strength for sled and sandbag.', sets: 4, reps: '8–10', weight: '18–26 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
          { name: 'Bent-Over Row', emoji: '🏋️', note: 'Pulling power for ski erg and rowing.', sets: 4, reps: '8–10', weight: '16–24 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
          { name: 'Sandbag Lunges', emoji: '🏋️', note: 'Bag on shoulder, lunge. If no sandbag, use heavy DB goblet hold.', sets: 3, reps: '10 each', weight: '20 kg bag', rest: 90, yt: 'https://www.youtube.com/results?search_query=sandbag+lunge+hyrox' },
          { name: 'Shoulder Press', emoji: '🙆', note: 'Overhead strength for wall balls.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
          { name: 'Ski Erg / Battle Ropes', emoji: '🔥', note: 'Ski erg intervals or 30s battle rope slams.', sets: 4, reps: '30s', weight: null, rest: 45, yt: 'https://www.youtube.com/results?search_query=ski+erg+technique+hyrox' },
          { name: 'Dead Hang', emoji: '🏋️', note: 'Grip endurance. Hold as long as possible.', sets: 3, reps: 'Max hold', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=dead+hang+grip+strength' },
          cooldown,
        ]
      },
      {
        dayLabel: 'Saturday — Day 4', name: 'Race Simulation', emoji: '🏁', totalSets: 8,
        exercises: [
          warmup,
          { name: 'Run 1km', emoji: '🏃', note: 'Start at race pace.', sets: 1, reps: '1km', weight: null, rest: 0, isWarmup: true, yt: '' },
          { name: 'Ski Erg / Battle Ropes', emoji: '🔥', note: '1000m ski erg or 2 min battle ropes.', sets: 1, reps: '1000m / 2min', weight: null, rest: 30, yt: 'https://www.youtube.com/results?search_query=ski+erg+hyrox' },
          { name: 'Sled Push', emoji: '🏃', note: '50m push. Go heavy.', sets: 2, reps: '50m', weight: '80–120 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=sled+push+hyrox' },
          { name: 'Burpee Broad Jumps', emoji: '🔥', note: '80m total distance.', sets: 1, reps: '80m', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=burpee+broad+jump+hyrox' },
          { name: 'Rowing', emoji: '🚣', note: '1000m at race pace.', sets: 1, reps: '1000m', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=rowing+hyrox' },
          { name: 'Farmers Carry', emoji: '🏋️', note: '200m carry, heavy.', sets: 1, reps: '200m', weight: '24–32 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=farmers+carry+hyrox' },
          { name: 'Wall Balls', emoji: '🏀', note: '75 reps total. Break as needed.', sets: 1, reps: '75', weight: '6–9 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=wall+ball+hyrox' },
          { name: 'Sandbag Lunges', emoji: '🏋️', note: '100m total. Bag on shoulder.', sets: 1, reps: '100m', weight: '20 kg', rest: 0, yt: 'https://www.youtube.com/results?search_query=sandbag+lunge+hyrox' },
          cooldown,
        ]
      }
    ]
  }
}
