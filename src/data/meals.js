export const dailyMacros = {
  calories: 1780, protein: 188, fat: 86, netCarbs: 24
}

export const meals = [
  {
    id: 'morning',
    time: '6:30 AM',
    name: 'Morning Protocol',
    emoji: '🌅',
    kcal: 10,
    items: [
      { name: '1 tbsp Apple Cider Vinegar (Bragg\'s) in water', kcal: 3, p: 0, f: 0, c: 0.1 },
      { name: '¼ tsp Himalayan pink salt in water', kcal: 0, p: 0, f: 0, c: 0 },
      { name: '5g Creatine Monohydrate', kcal: 0, p: 0, f: 0, c: 0 },
    ],
    tip: 'Drink on empty stomach. Wait 20 min before eating.'
  },
  {
    id: 'breakfast',
    time: '7:00 AM',
    name: 'Breakfast',
    emoji: '🍳',
    kcal: 380,
    items: [
      { name: '3 whole eggs (scrambled/fried in butter)', kcal: 210, p: 18, f: 15, c: 1.5 },
      { name: '½ avocado (sliced)', kcal: 120, p: 1.5, f: 11, c: 1.5 },
      { name: '1 tbsp Sambal Garing Che Nor', kcal: 30, p: 0.5, f: 0, c: 0.5 },
      { name: 'Multivitamin tablet', kcal: 0, p: 0, f: 0, c: 0 },
    ],
    tip: 'Cook eggs in 1 tsp butter or coconut oil.'
  },
  {
    id: 'mid-morning',
    time: '10:00 AM',
    name: 'Mid-Morning Shake',
    emoji: '🥤',
    kcal: 140,
    items: [
      { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
      { name: 'Ice + shake', kcal: 0, p: 0, f: 0, c: 0 },
    ],
    tip: 'Use a shaker bottle. Can add 1 tbsp MCT oil for +120 kcal if needed.'
  },
  {
    id: 'lunch',
    time: '1:00 PM',
    name: 'Lunch',
    emoji: '🍗',
    kcal: 510,
    items: [
      { name: '½ Baker\'s Cottage roast chicken (skin on)', kcal: 350, p: 45, f: 18, c: 0 },
      { name: '1 cup bayam (spinach), sautéed with garlic', kcal: 40, p: 3, f: 2, c: 1 },
      { name: '20 almonds (~25g)', kcal: 140, p: 5, f: 12, c: 3 },
    ],
    tip: 'Eat the chicken skin — it\'s keto-friendly fat. Season bayam with garlic + salt.'
  },
  {
    id: 'afternoon',
    time: '4:00 PM',
    name: 'Afternoon Shake',
    emoji: '🥤',
    kcal: 140,
    items: [
      { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
      { name: 'Ice + shake', kcal: 0, p: 0, f: 0, c: 0 },
    ],
    tip: 'Pre-workout if training in the afternoon.'
  },
  {
    id: 'dinner',
    time: '7:30 PM',
    name: 'Dinner',
    emoji: '🍽️',
    kcal: 560,
    items: [
      { name: '½ Baker\'s Cottage roast chicken (skin on)', kcal: 350, p: 45, f: 18, c: 0 },
      { name: '120g Greek yogurt (full fat, unsweetened)', kcal: 100, p: 10, f: 5, c: 4 },
      { name: '½ avocado (sliced)', kcal: 120, p: 1.5, f: 11, c: 1.5 },
    ],
    tip: 'Greek yogurt = Farmers Union or Emborg brand from Jaya Grocer.'
  },
  {
    id: 'evening',
    time: '9:00 PM',
    name: 'Evening',
    emoji: '🌙',
    kcal: 70,
    items: [
      { name: '1 cheese string', kcal: 60, p: 5, f: 4, c: 0.5 },
      { name: 'Magnesium supplement (400mg)', kcal: 0, p: 0, f: 0, c: 0 },
    ],
    tip: 'Magnesium helps sleep and muscle recovery. Take 30 min before bed.'
  }
]

export const postKetoExitPlan = [
  { week: 'Week 1–2', carbs: '50–75g/day', note: 'Add berries, sweet potato, extra veg' },
  { week: 'Week 3–4', carbs: '100–125g/day', note: 'Add oats, rice (1 serving), more fruit' },
  { week: 'Maintenance', carbs: '150–200g/day', note: 'Balanced macros, keep protein high (1.6–2g/kg)' },
]

export const cheatMeals = [
  { name: 'Nasi Lemak', note: 'With ayam goreng berempah. Once a week max.' },
  { name: 'Roti Canai', note: 'Skip dhal, go for kuah kari ayam.' },
  { name: 'Char Kuey Teow', note: 'Choose the less oily stall.' },
  { name: 'Satay', note: '10 sticks + kuah kacang. Skip the nasi impit.' },
  { name: 'Chicken Rice', note: 'Go roasted, not fried. Ask for less rice.' },
]
