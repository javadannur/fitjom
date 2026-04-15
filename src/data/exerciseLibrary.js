export const categories = [
  { value: 'dumbbell', label: 'Dumbbell', emoji: '🏋️' },
  { value: 'barbell', label: 'Barbell', emoji: '🏋️‍♂️' },
  { value: 'machine', label: 'Machine', emoji: '⚙️' },
  { value: 'bodyweight', label: 'Bodyweight', emoji: '🤸' },
  { value: 'cable', label: 'Cable', emoji: '🔗' },
  { value: 'cardio', label: 'Cardio', emoji: '🏃' },
]

export const exerciseLibrary = {
  dumbbell: [
    // Chest
    { name: 'Dumbbell Bench Press', emoji: '💪', muscle: 'Chest', note: 'Feet flat, slight arch. Lower to chest, press up.', sets: 4, reps: '8–10', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bench+press+form' },
    { name: 'Incline Dumbbell Press', emoji: '💪', muscle: 'Chest', note: '30° incline. Press up and slightly inward.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=incline+dumbbell+press+form' },
    { name: 'Dumbbell Floor Press', emoji: '💪', muscle: 'Chest', note: 'Lie on floor, elbows touch floor each rep.', sets: 3, reps: '10–12', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+floor+press+form' },
    { name: 'Dumbbell Fly', emoji: '💪', muscle: 'Chest', note: 'Slight elbow bend, open arms wide, squeeze together.', sets: 3, reps: '12–15', weight: '8–12 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+fly+form' },
    // Shoulders
    { name: 'Dumbbell Shoulder Press', emoji: '🙆', muscle: 'Shoulders', note: 'Press overhead, don\'t lean back.', sets: 3, reps: '10–12', weight: '10–15 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+shoulder+press+form' },
    { name: 'Lateral Raises', emoji: '🙆', muscle: 'Shoulders', note: 'Slight elbow bend, raise to shoulder height.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+form' },
    { name: 'Front Raises', emoji: '🙆', muscle: 'Shoulders', note: 'Alternate arms, raise to eye level.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+front+raise+form' },
    { name: 'Rear Delt Fly', emoji: '🙆', muscle: 'Shoulders', note: 'Bent over, squeeze rear delts at top.', sets: 3, reps: '12–15', weight: '5–8 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=rear+delt+fly+dumbbell+form' },
    { name: 'Arnold Press', emoji: '🙆', muscle: 'Shoulders', note: 'Rotate palms from facing you to forward as you press.', sets: 3, reps: '10–12', weight: '8–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=arnold+press+form' },
    // Back
    { name: 'Dumbbell Bent-Over Row', emoji: '🏋️', muscle: 'Back', note: 'Hinge 45°, pull to lower chest, squeeze shoulder blades.', sets: 4, reps: '8–10', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bent+over+row+form' },
    { name: 'Single-Arm Row', emoji: '🏋️', muscle: 'Back', note: 'One hand on bench, pull to hip, full stretch.', sets: 3, reps: '10–12 each', weight: '14–20 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+arm+dumbbell+row+form' },
    { name: 'Dumbbell Pullover', emoji: '🏋️', muscle: 'Back', note: 'Lie across bench, lower DB behind head, pull back over.', sets: 3, reps: '12–15', weight: '12–18 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+pullover+form' },
    // Arms
    { name: 'Bicep Curl', emoji: '💪', muscle: 'Biceps', note: 'Keep elbows pinned, full range, squeeze at top.', sets: 3, reps: '12–15', weight: '10–14 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+bicep+curl+form' },
    { name: 'Hammer Curl', emoji: '💪', muscle: 'Biceps', note: 'Neutral grip, builds brachialis.', sets: 3, reps: '12–15', weight: '10–14 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+hammer+curl+form' },
    { name: 'Concentration Curl', emoji: '💪', muscle: 'Biceps', note: 'Elbow on inner thigh, isolate the bicep.', sets: 3, reps: '12–15', weight: '8–12 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=concentration+curl+form' },
    { name: 'Overhead Tricep Extension', emoji: '💪', muscle: 'Triceps', note: 'Keep elbows close to head, extend fully.', sets: 3, reps: '12–15', weight: '10–14 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+overhead+tricep+extension+form' },
    { name: 'Tricep Kickback', emoji: '💪', muscle: 'Triceps', note: 'Upper arm parallel to floor, extend fully.', sets: 3, reps: '12–15', weight: '6–10 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=tricep+kickback+dumbbell+form' },
    // Legs
    { name: 'Goblet Squat', emoji: '🦵', muscle: 'Quads', note: 'Hold DB at chest, squat deep, push knees out.', sets: 4, reps: '10–12', weight: '16–24 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=goblet+squat+dumbbell+form' },
    { name: 'Dumbbell Romanian Deadlift', emoji: '🦵', muscle: 'Hamstrings', note: 'Soft knees, hinge at hips, feel hamstring stretch.', sets: 3, reps: '10–12', weight: '15–22 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+form' },
    { name: 'Dumbbell Reverse Lunges', emoji: '🦵', muscle: 'Quads', note: 'Step back, front knee tracks over toe.', sets: 3, reps: '10 each', weight: '10–16 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+reverse+lunge+form' },
    { name: 'Dumbbell Step-Ups', emoji: '🦵', muscle: 'Quads', note: 'Drive through top foot, don\'t push off back leg.', sets: 3, reps: '10 each', weight: '10–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+step+up+form' },
    { name: 'Dumbbell Hip Thrust', emoji: '🍑', muscle: 'Glutes', note: 'Back on bench, drive hips up, squeeze hard.', sets: 4, reps: '12–15', weight: '20–30 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+hip+thrust+form' },
    { name: 'Sumo Squat', emoji: '🦵', muscle: 'Quads', note: 'Wide stance, toes out, hold DB between legs.', sets: 3, reps: '12', weight: '16–24 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+sumo+squat+form' },
    { name: 'Single-Leg RDL', emoji: '🦵', muscle: 'Hamstrings', note: 'One leg back, hinge at hip, keep back straight.', sets: 3, reps: '10 each', weight: '10–14 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=single+leg+romanian+deadlift+form' },
    { name: 'Calf Raises (DB)', emoji: '🦵', muscle: 'Calves', note: 'Full range, pause at top, slow negative.', sets: 3, reps: '15–20', weight: '15–20 kg/hand', rest: 60, yt: 'https://www.youtube.com/results?search_query=dumbbell+calf+raise+form' },
    { name: 'Bulgarian Split Squat', emoji: '🦵', muscle: 'Quads', note: 'Rear foot elevated, deep stretch at bottom.', sets: 3, reps: '10 each', weight: '12–18 kg/hand', rest: 90, yt: 'https://www.youtube.com/results?search_query=dumbbell+bulgarian+split+squat+form' },
  ],

  barbell: [
    // Chest
    { name: 'Barbell Bench Press', emoji: '💪', muscle: 'Chest', note: 'Grip slightly wider than shoulder. Touch chest, press up.', sets: 4, reps: '6–8', weight: '40–80 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+bench+press+form' },
    { name: 'Incline Barbell Press', emoji: '💪', muscle: 'Chest', note: '30° incline, lower to upper chest.', sets: 3, reps: '8–10', weight: '30–60 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=incline+barbell+bench+press+form' },
    { name: 'Close-Grip Bench Press', emoji: '💪', muscle: 'Triceps', note: 'Hands shoulder-width, elbows tucked.', sets: 3, reps: '8–10', weight: '30–50 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=close+grip+bench+press+form' },
    // Back
    { name: 'Barbell Row', emoji: '🏋️', muscle: 'Back', note: 'Hinge at hips, pull to belly button, squeeze lats.', sets: 4, reps: '6–8', weight: '40–70 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+row+form' },
    { name: 'Pendlay Row', emoji: '🏋️', muscle: 'Back', note: 'From floor each rep, explosive pull.', sets: 4, reps: '6–8', weight: '40–60 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=pendlay+row+form' },
    // Shoulders
    { name: 'Overhead Press', emoji: '🙆', muscle: 'Shoulders', note: 'Strict press from front rack. No leg drive.', sets: 4, reps: '6–8', weight: '30–50 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+overhead+press+form' },
    { name: 'Upright Row', emoji: '🙆', muscle: 'Shoulders', note: 'Pull to chin level, elbows high.', sets: 3, reps: '10–12', weight: '20–35 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=barbell+upright+row+form' },
    // Arms
    { name: 'Barbell Curl', emoji: '💪', muscle: 'Biceps', note: 'Strict form, no swinging, full ROM.', sets: 3, reps: '10–12', weight: '20–35 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=barbell+curl+form' },
    { name: 'Skull Crushers', emoji: '💪', muscle: 'Triceps', note: 'Lower to forehead, extend fully. EZ bar preferred.', sets: 3, reps: '10–12', weight: '15–30 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=skull+crushers+form' },
    // Legs
    { name: 'Barbell Squat', emoji: '🦵', muscle: 'Quads', note: 'Bar on upper back, squat to parallel or below.', sets: 4, reps: '6–8', weight: '40–100 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+back+squat+form' },
    { name: 'Front Squat', emoji: '🦵', muscle: 'Quads', note: 'Bar on front delts, elbows high, upright torso.', sets: 4, reps: '8–10', weight: '30–70 kg', rest: 120, yt: 'https://www.youtube.com/results?search_query=barbell+front+squat+form' },
    { name: 'Barbell Deadlift', emoji: '🦵', muscle: 'Full Body', note: 'Hinge at hips, keep bar close, drive through heels.', sets: 4, reps: '5–6', weight: '60–120 kg', rest: 180, yt: 'https://www.youtube.com/results?search_query=barbell+deadlift+form' },
    { name: 'Barbell RDL', emoji: '🦵', muscle: 'Hamstrings', note: 'Soft knees, hinge, feel hamstring stretch.', sets: 3, reps: '8–10', weight: '40–80 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=barbell+romanian+deadlift+form' },
    { name: 'Barbell Hip Thrust', emoji: '🍑', muscle: 'Glutes', note: 'Back on bench, bar on hips, drive up and squeeze.', sets: 4, reps: '10–12', weight: '40–80 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=barbell+hip+thrust+form' },
    { name: 'Barbell Lunges', emoji: '🦵', muscle: 'Quads', note: 'Bar on back, step forward, lower back knee.', sets: 3, reps: '10 each', weight: '20–40 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=barbell+lunge+form' },
  ],

  machine: [
    // Chest
    { name: 'Chest Press Machine', emoji: '💪', muscle: 'Chest', note: 'Adjust seat so handles are at chest height.', sets: 3, reps: '10–12', weight: 'Plate 3–6', rest: 60, yt: 'https://www.youtube.com/results?search_query=chest+press+machine+form' },
    { name: 'Pec Deck / Fly Machine', emoji: '💪', muscle: 'Chest', note: 'Squeeze at the center, slow negative.', sets: 3, reps: '12–15', weight: 'Plate 2–4', rest: 60, yt: 'https://www.youtube.com/results?search_query=pec+deck+machine+form' },
    // Back
    { name: 'Lat Pulldown', emoji: '🏋️', muscle: 'Back', note: 'Wide grip, pull to upper chest, squeeze lats.', sets: 4, reps: '10–12', weight: '40–70 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=lat+pulldown+form' },
    { name: 'Seated Row Machine', emoji: '🏋️', muscle: 'Back', note: 'Pull to belly, squeeze shoulder blades together.', sets: 3, reps: '10–12', weight: '40–60 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=seated+row+machine+form' },
    { name: 'Assisted Pull-Up', emoji: '🏋️', muscle: 'Back', note: 'Full hang to chin over bar. Reduce assist over time.', sets: 3, reps: '8–10', weight: 'Assist', rest: 90, yt: 'https://www.youtube.com/results?search_query=assisted+pull+up+machine+form' },
    // Shoulders
    { name: 'Shoulder Press Machine', emoji: '🙆', muscle: 'Shoulders', note: 'Press straight up, don\'t lock elbows.', sets: 3, reps: '10–12', weight: 'Plate 2–4', rest: 90, yt: 'https://www.youtube.com/results?search_query=shoulder+press+machine+form' },
    { name: 'Lateral Raise Machine', emoji: '🙆', muscle: 'Shoulders', note: 'Slow and controlled, pause at top.', sets: 3, reps: '12–15', weight: 'Plate 1–3', rest: 60, yt: 'https://www.youtube.com/results?search_query=lateral+raise+machine+form' },
    { name: 'Reverse Fly Machine', emoji: '🙆', muscle: 'Shoulders', note: 'Squeeze rear delts at end range.', sets: 3, reps: '12–15', weight: 'Plate 1–3', rest: 60, yt: 'https://www.youtube.com/results?search_query=reverse+fly+machine+form' },
    // Legs
    { name: 'Leg Press', emoji: '🦵', muscle: 'Quads', note: 'Feet shoulder width, lower until 90°.', sets: 4, reps: '10–12', weight: '80–160 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=leg+press+machine+form' },
    { name: 'Leg Extension', emoji: '🦵', muscle: 'Quads', note: 'Extend fully, squeeze at top, slow negative.', sets: 3, reps: '12–15', weight: 'Plate 3–5', rest: 60, yt: 'https://www.youtube.com/results?search_query=leg+extension+machine+form' },
    { name: 'Leg Curl', emoji: '🦵', muscle: 'Hamstrings', note: 'Curl fully, squeeze at top.', sets: 3, reps: '12–15', weight: 'Plate 3–5', rest: 60, yt: 'https://www.youtube.com/results?search_query=leg+curl+machine+form' },
    { name: 'Hip Abductor Machine', emoji: '🍑', muscle: 'Glutes', note: 'Push knees out, squeeze at widest point.', sets: 3, reps: '15–20', weight: 'Plate 3–5', rest: 60, yt: 'https://www.youtube.com/results?search_query=hip+abductor+machine+form' },
    { name: 'Calf Raise Machine', emoji: '🦵', muscle: 'Calves', note: 'Full range, pause at top, slow negative.', sets: 3, reps: '15–20', weight: 'Plate 3–5', rest: 60, yt: 'https://www.youtube.com/results?search_query=seated+calf+raise+machine+form' },
    { name: 'Smith Machine Squat', emoji: '🦵', muscle: 'Quads', note: 'Feet slightly forward, squat deep.', sets: 4, reps: '10–12', weight: '20–60 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=smith+machine+squat+form' },
    // Arms
    { name: 'Tricep Pushdown (Cable)', emoji: '💪', muscle: 'Triceps', note: 'Elbows pinned, push down, squeeze at bottom.', sets: 3, reps: '12–15', weight: '15–30 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=tricep+pushdown+cable+form' },
    { name: 'Cable Bicep Curl', emoji: '💪', muscle: 'Biceps', note: 'Curl with cable for constant tension.', sets: 3, reps: '12–15', weight: '10–25 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+bicep+curl+form' },
  ],

  bodyweight: [
    { name: 'Push-Ups', emoji: '💪', muscle: 'Chest', note: 'Hands shoulder-width, lower chest to floor.', sets: 3, reps: '10–20', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=push+ups+proper+form' },
    { name: 'Pull-Ups', emoji: '🏋️', muscle: 'Back', note: 'Full hang, pull chin over bar.', sets: 3, reps: '5–10', weight: null, rest: 90, yt: 'https://www.youtube.com/results?search_query=pull+ups+proper+form' },
    { name: 'Chin-Ups', emoji: '🏋️', muscle: 'Biceps', note: 'Underhand grip, pull chin over bar.', sets: 3, reps: '5–10', weight: null, rest: 90, yt: 'https://www.youtube.com/results?search_query=chin+ups+proper+form' },
    { name: 'Dips', emoji: '💪', muscle: 'Triceps', note: 'Lean slightly forward for chest, upright for triceps.', sets: 3, reps: '8–12', weight: null, rest: 90, yt: 'https://www.youtube.com/results?search_query=dips+exercise+form' },
    { name: 'Plank', emoji: '🧱', muscle: 'Core', note: 'Straight line head to heels, squeeze everything.', sets: 3, reps: '30–60s', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=plank+form+guide' },
    { name: 'Dead Bug', emoji: '🧱', muscle: 'Core', note: 'Opposite arm/leg extend, keep lower back flat.', sets: 3, reps: '10 each', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=dead+bug+exercise+form' },
    { name: 'Mountain Climbers', emoji: '🔥', muscle: 'Core', note: 'Drive knees to chest alternating, keep hips low.', sets: 3, reps: '20 each', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=mountain+climbers+form' },
    { name: 'Bodyweight Squat', emoji: '🦵', muscle: 'Quads', note: 'Feet shoulder-width, squat deep, drive up.', sets: 3, reps: '15–20', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=bodyweight+squat+form' },
    { name: 'Glute Bridge', emoji: '🍑', muscle: 'Glutes', note: 'Drive hips up, squeeze glutes hard at top.', sets: 3, reps: '15–20', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=glute+bridge+form' },
    { name: 'Burpees', emoji: '🔥', muscle: 'Full Body', note: 'Squat, kick back, push-up, jump up.', sets: 3, reps: '10', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=burpees+proper+form' },
  ],

  cable: [
    { name: 'Cable Chest Fly', emoji: '💪', muscle: 'Chest', note: 'Step forward, bring handles together at chest height.', sets: 3, reps: '12–15', weight: '10–20 kg/side', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+chest+fly+form' },
    { name: 'Cable Row', emoji: '🏋️', muscle: 'Back', note: 'Sit upright, pull to belly, squeeze lats.', sets: 3, reps: '10–12', weight: '30–50 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=cable+row+form' },
    { name: 'Face Pulls', emoji: '🙆', muscle: 'Shoulders', note: 'Pull rope to face, external rotate at end.', sets: 3, reps: '15–20', weight: '10–20 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=face+pulls+cable+form' },
    { name: 'Cable Lateral Raise', emoji: '🙆', muscle: 'Shoulders', note: 'Cross-body cable, raise to shoulder height.', sets: 3, reps: '12–15', weight: '5–10 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+lateral+raise+form' },
    { name: 'Tricep Rope Pushdown', emoji: '💪', muscle: 'Triceps', note: 'Spread rope at bottom, squeeze triceps.', sets: 3, reps: '12–15', weight: '15–25 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=tricep+rope+pushdown+form' },
    { name: 'Cable Curl', emoji: '💪', muscle: 'Biceps', note: 'Constant tension throughout the curl.', sets: 3, reps: '12–15', weight: '10–20 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+bicep+curl+form' },
    { name: 'Cable Woodchop', emoji: '🧱', muscle: 'Core', note: 'Rotate from high to low, control the movement.', sets: 3, reps: '12 each', weight: '10–20 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+woodchop+form' },
    { name: 'Cable Pull-Through', emoji: '🍑', muscle: 'Glutes', note: 'Hinge at hips, drive forward with glutes.', sets: 3, reps: '12–15', weight: '20–35 kg', rest: 60, yt: 'https://www.youtube.com/results?search_query=cable+pull+through+form' },
  ],

  cardio: [
    { name: 'Treadmill Walk (Incline)', emoji: '🚶', muscle: 'Fat Burn', note: '12% incline, 3–3.5 km/h. Zone 2 fat burn.', sets: 1, reps: '20–30 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=incline+treadmill+walk+fat+burn' },
    { name: 'Treadmill Run', emoji: '🏃', muscle: 'Endurance', note: 'Steady state at conversational pace.', sets: 1, reps: '20–40 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=treadmill+running+form' },
    { name: 'Treadmill HIIT Sprints', emoji: '🏃', muscle: 'HIIT', note: '30s sprint / 60s walk. Repeat 8–12 rounds.', sets: 10, reps: '30s on / 60s off', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=treadmill+hiit+sprint+workout' },
    { name: 'Rowing Machine', emoji: '🚣', muscle: 'Full Body', note: 'Drive with legs first, then pull. Steady pace.', sets: 1, reps: '2000m', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=rowing+machine+technique+beginner' },
    { name: 'Rowing Intervals', emoji: '🚣', muscle: 'HIIT', note: '500m hard / 1 min rest. Repeat 4–6 rounds.', sets: 5, reps: '500m', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=rowing+machine+interval+workout' },
    { name: 'Stationary Bike', emoji: '🚴', muscle: 'Endurance', note: 'Moderate resistance, steady cadence 70–90 RPM.', sets: 1, reps: '20–30 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=stationary+bike+workout+beginner' },
    { name: 'Bike HIIT Intervals', emoji: '🚴', muscle: 'HIIT', note: '20s all-out / 40s easy. Repeat 10–15 rounds.', sets: 12, reps: '20s on / 40s off', weight: null, rest: 40, yt: 'https://www.youtube.com/results?search_query=exercise+bike+hiit+workout' },
    { name: 'Stair Climber', emoji: '🪜', muscle: 'Legs / Cardio', note: 'Moderate pace, don\'t lean on handles.', sets: 1, reps: '15–20 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=stair+climber+machine+workout' },
    { name: 'Elliptical', emoji: '🏃', muscle: 'Low Impact', note: 'Good for joint-friendly cardio. Moderate resistance.', sets: 1, reps: '20–30 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=elliptical+workout+proper+form' },
    { name: 'Jump Rope', emoji: '⏭️', muscle: 'HIIT / Coordination', note: 'Start with 30s on / 30s off. Build up to continuous.', sets: 8, reps: '30–60s', weight: null, rest: 30, yt: 'https://www.youtube.com/results?search_query=jump+rope+workout+beginner' },
    { name: 'Ski Erg', emoji: '🎿', muscle: 'Full Body', note: 'Drive with lats and core. Great Hyrox prep.', sets: 1, reps: '1000m', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=ski+erg+technique' },
    { name: 'Assault Bike', emoji: '🚴', muscle: 'HIIT', note: 'Arms + legs. 20 cal sprints with rest.', sets: 6, reps: '20 cal', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=assault+bike+workout' },
    { name: 'Swimming', emoji: '🏊', muscle: 'Full Body', note: 'Low impact, great for active recovery.', sets: 1, reps: '20–30 min', weight: null, rest: 0, yt: 'https://www.youtube.com/results?search_query=swimming+workout+for+fitness' },
    { name: 'Battle Ropes', emoji: '🔥', muscle: 'Upper Body / HIIT', note: 'Alternating waves 30s. Keep core tight.', sets: 6, reps: '30s', weight: null, rest: 30, yt: 'https://www.youtube.com/results?search_query=battle+ropes+workout+form' },
    { name: 'Box Jumps', emoji: '🔥', muscle: 'Explosive / Legs', note: 'Land softly, step down. Don\'t bounce.', sets: 4, reps: '8–10', weight: null, rest: 60, yt: 'https://www.youtube.com/results?search_query=box+jump+form+technique' },
    { name: 'Sled Push', emoji: '🏃', muscle: 'Legs / Conditioning', note: 'Low stance, drive with legs. Great finisher.', sets: 4, reps: '25m', weight: '60–100 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=sled+push+form+technique' },
    { name: 'Sled Pull', emoji: '🏃', muscle: 'Back / Conditioning', note: 'Face the sled, pull hand over hand.', sets: 4, reps: '25m', weight: '40–80 kg', rest: 90, yt: 'https://www.youtube.com/results?search_query=sled+pull+form+technique' },
  ],
}
