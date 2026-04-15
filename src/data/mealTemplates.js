// Malaysian meal templates for weight loss, scaled by calorie target
// All meals use common Malaysian foods available at local restaurants & markets

const maleMeals = {
  1400: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 350,
      items: [
        { name: '2 telur rebus (hard-boiled eggs)', kcal: 140, p: 12, f: 10, c: 1 },
        { name: '1 keping roti wholemeal + kaya (thin)', kcal: 130, p: 4, f: 3, c: 22 },
        { name: 'Kopi O kosong (black coffee)', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Skip the roti canai — 1 piece is 300 kcal. Roti wholemeal is better.' },
    { id: 'lunch', time: '12:30 PM', name: 'Lunch', emoji: '🍗', kcal: 450,
      items: [
        { name: 'Nasi putih (½ cup — fist size)', kcal: 130, p: 3, f: 0, c: 28 },
        { name: 'Ayam panggang / bakar (1 piece, no skin)', kcal: 200, p: 30, f: 8, c: 2 },
        { name: 'Sayur campur (mixed veg, kuah less minyak)', kcal: 60, p: 2, f: 3, c: 6 },
        { name: 'Sup sayur / tomyam (clear)', kcal: 40, p: 2, f: 1, c: 5 },
      ], tip: 'At mamak/nasi campur — ask for kurang nasi, extra sayur, ayam bakar instead of goreng.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🥤', kcal: 150,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
        { name: '1 banana (pisang)', kcal: 90, p: 1, f: 0, c: 23 },
      ], tip: 'If no whey, eat 2 telur rebus or Greek yogurt instead.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 400,
      items: [
        { name: 'Ikan siakap / tenggiri bakar (grilled fish)', kcal: 180, p: 32, f: 5, c: 0 },
        { name: 'Bayam / kangkung goreng belacan (less oil)', kcal: 70, p: 3, f: 4, c: 4 },
        { name: 'Tauhu goreng (2 pieces)', kcal: 100, p: 8, f: 6, c: 3 },
        { name: 'Ulam / timun / salad', kcal: 20, p: 1, f: 0, c: 4 },
      ], tip: 'Skip the rice at dinner. Fill up on protein + veg.' },
  ],
  1600: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 400,
      items: [
        { name: '3 telur (scrambled / mata kerbau)', kcal: 210, p: 18, f: 15, c: 1 },
        { name: '2 keping roti wholemeal', kcal: 160, p: 6, f: 3, c: 28 },
        { name: 'Kopi O kosong', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Cook eggs with minimal oil. Air fryer is best.' },
    { id: 'lunch', time: '12:30 PM', name: 'Lunch', emoji: '🍗', kcal: 500,
      items: [
        { name: 'Nasi putih (¾ cup)', kcal: 190, p: 4, f: 0, c: 42 },
        { name: 'Ayam dada goreng kunyit (chicken breast)', kcal: 200, p: 30, f: 8, c: 2 },
        { name: 'Sayur campur / kailan ikan masin', kcal: 70, p: 3, f: 3, c: 6 },
        { name: 'Telur dadar (1 piece)', kcal: 90, p: 6, f: 7, c: 1 },
      ], tip: 'Nasi campur stall — point at protein first, then veg. Ask kurang nasi.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🥤', kcal: 200,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
        { name: '15 almonds / kacang badam', kcal: 100, p: 4, f: 9, c: 2 },
      ], tip: 'Good pre-workout snack if training in the afternoon.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 450,
      items: [
        { name: 'Ikan bakar + air asam (grilled fish)', kcal: 200, p: 34, f: 6, c: 2 },
        { name: 'Kangkung belacan', kcal: 70, p: 3, f: 4, c: 4 },
        { name: 'Tauhu / tempe goreng (2 pieces)', kcal: 120, p: 10, f: 7, c: 4 },
        { name: 'Timun + tomato salad', kcal: 25, p: 1, f: 0, c: 5 },
      ], tip: 'No rice at dinner. Protein + vegetables only.' },
  ],
  1800: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 450,
      items: [
        { name: '3 telur + 1 keping cheese (omelette)', kcal: 280, p: 22, f: 20, c: 2 },
        { name: '2 keping roti wholemeal + butter', kcal: 190, p: 5, f: 6, c: 28 },
        { name: 'Kopi O kosong', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Add cheese for extra protein. Avoid kaya if possible.' },
    { id: 'mid', time: '10:00 AM', name: 'Mid-Morning', emoji: '🥤', kcal: 150,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
      ], tip: 'Keeps you full until lunch.' },
    { id: 'lunch', time: '1:00 PM', name: 'Lunch', emoji: '🍗', kcal: 550,
      items: [
        { name: 'Nasi putih (¾ cup)', kcal: 190, p: 4, f: 0, c: 42 },
        { name: 'Ayam bakar / panggang (1 big piece)', kcal: 220, p: 32, f: 10, c: 0 },
        { name: 'Sayur campur / terung goreng', kcal: 80, p: 2, f: 5, c: 6 },
        { name: 'Sup ayam / tomyam', kcal: 50, p: 4, f: 2, c: 3 },
      ], tip: 'Nasi campur or chicken rice (roasted, not fried). Ask for less rice.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🍌', kcal: 200,
      items: [
        { name: '1 banana (pisang)', kcal: 90, p: 1, f: 0, c: 23 },
        { name: '20 almonds / kacang badam', kcal: 140, p: 5, f: 12, c: 3 },
      ], tip: 'Good pre-workout combo.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 500,
      items: [
        { name: 'Ikan / ayam bakar (grilled)', kcal: 220, p: 34, f: 8, c: 0 },
        { name: 'Bayam / sawi goreng (less oil)', kcal: 70, p: 3, f: 4, c: 4 },
        { name: 'Tempe goreng (3 pieces)', kcal: 150, p: 12, f: 8, c: 6 },
        { name: 'Ulam + sambal belacan', kcal: 30, p: 1, f: 1, c: 4 },
      ], tip: 'Skip nasi at dinner. Load up protein.' },
  ],
  2000: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 500,
      items: [
        { name: '3 telur + cheese omelette', kcal: 280, p: 22, f: 20, c: 2 },
        { name: '2 keping roti wholemeal + peanut butter', kcal: 230, p: 9, f: 10, c: 26 },
        { name: 'Kopi O kosong', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Peanut butter = healthy fats + protein. Get no-sugar-added brand.' },
    { id: 'mid', time: '10:00 AM', name: 'Mid-Morning', emoji: '🥤', kcal: 180,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
        { name: '1 banana (pisang)', kcal: 90, p: 1, f: 0, c: 23 },
      ], tip: 'Whey + banana is a solid combo.' },
    { id: 'lunch', time: '1:00 PM', name: 'Lunch', emoji: '🍗', kcal: 600,
      items: [
        { name: 'Nasi putih (1 cup)', kcal: 260, p: 5, f: 0, c: 56 },
        { name: 'Ayam goreng kunyit / bakar (1 big piece)', kcal: 230, p: 30, f: 12, c: 2 },
        { name: 'Sayur campur / kangkung', kcal: 70, p: 3, f: 3, c: 6 },
        { name: 'Telur dadar (1 piece)', kcal: 90, p: 6, f: 7, c: 1 },
      ], tip: 'You can have more rice at this level. Still prioritize protein first.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🥜', kcal: 200,
      items: [
        { name: '25 almonds / kacang badam', kcal: 160, p: 6, f: 14, c: 3 },
        { name: '1 cheese string', kcal: 60, p: 5, f: 4, c: 0.5 },
      ], tip: 'Nuts + cheese = protein + healthy fats.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 550,
      items: [
        { name: 'Ikan siakap bakar / ayam bakar', kcal: 250, p: 38, f: 10, c: 0 },
        { name: 'Nasi putih (½ cup)', kcal: 130, p: 3, f: 0, c: 28 },
        { name: 'Sayur bayam / kailan', kcal: 60, p: 3, f: 3, c: 4 },
        { name: 'Tauhu telur', kcal: 100, p: 8, f: 6, c: 3 },
      ], tip: 'Small portion of rice at dinner OK at this calorie level.' },
  ],
}

const femaleMeals = {
  1200: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 300,
      items: [
        { name: '2 telur rebus (hard-boiled eggs)', kcal: 140, p: 12, f: 10, c: 1 },
        { name: '1 keping roti wholemeal', kcal: 80, p: 3, f: 1, c: 14 },
        { name: 'Teh O kosong / green tea', kcal: 2, p: 0, f: 0, c: 0 },
      ], tip: 'Keep breakfast simple and protein-focused.' },
    { id: 'lunch', time: '12:30 PM', name: 'Lunch', emoji: '🍗', kcal: 400,
      items: [
        { name: 'Nasi putih (½ cup — fist size)', kcal: 130, p: 3, f: 0, c: 28 },
        { name: 'Ayam bakar (1 piece, tanpa kulit)', kcal: 160, p: 26, f: 6, c: 0 },
        { name: 'Sayur campur / sawi', kcal: 50, p: 2, f: 2, c: 5 },
        { name: 'Sup sayur', kcal: 35, p: 1, f: 1, c: 5 },
      ], tip: 'Nasi campur — pilih ayam bakar, banyak sayur, kurang nasi.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🥤', kcal: 130,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
      ], tip: 'Or swap for 150g Greek yogurt if you prefer.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 350,
      items: [
        { name: 'Ikan bakar / steamed (1 piece)', kcal: 160, p: 28, f: 5, c: 0 },
        { name: 'Bayam / kangkung (kurang minyak)', kcal: 50, p: 2, f: 3, c: 3 },
        { name: 'Tauhu (2 pieces)', kcal: 80, p: 7, f: 5, c: 2 },
        { name: 'Timun + tomato', kcal: 20, p: 1, f: 0, c: 4 },
      ], tip: 'No rice at dinner. High protein + vegetables.' },
  ],
  1400: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 350,
      items: [
        { name: '2 telur (scrambled) + sayur', kcal: 160, p: 12, f: 11, c: 2 },
        { name: '1 keping roti wholemeal + kaya (thin)', kcal: 130, p: 4, f: 3, c: 22 },
        { name: 'Teh O kosong / kopi O kosong', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Add spinach/tomato to your eggs for fibre.' },
    { id: 'lunch', time: '12:30 PM', name: 'Lunch', emoji: '🍗', kcal: 450,
      items: [
        { name: 'Nasi putih (½ cup)', kcal: 130, p: 3, f: 0, c: 28 },
        { name: 'Ayam panggang / bakar (1 piece)', kcal: 180, p: 28, f: 7, c: 0 },
        { name: 'Sayur campur / ulam', kcal: 60, p: 2, f: 3, c: 5 },
        { name: 'Telur dadar (half)', kcal: 50, p: 3, f: 4, c: 0.5 },
      ], tip: 'Avoid fried items — choose bakar/panggang/rebus.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🥤', kcal: 170,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
        { name: '10 almonds / kacang badam', kcal: 70, p: 3, f: 6, c: 1 },
      ], tip: 'Protein shake keeps you full until dinner.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 400,
      items: [
        { name: 'Ikan steamed / bakar (1 piece)', kcal: 170, p: 30, f: 5, c: 0 },
        { name: 'Kangkung / bayam goreng (kurang minyak)', kcal: 60, p: 3, f: 3, c: 4 },
        { name: 'Tempe goreng (2 pieces)', kcal: 100, p: 8, f: 6, c: 4 },
        { name: 'Sup sayur', kcal: 40, p: 2, f: 1, c: 5 },
      ], tip: 'Tempe is great — high protein, affordable, Malaysian superfood.' },
  ],
  1600: [
    { id: 'morning', time: '7:00 AM', name: 'Breakfast', emoji: '🍳', kcal: 380,
      items: [
        { name: '2 telur + cheese (omelette)', kcal: 210, p: 16, f: 16, c: 1 },
        { name: '2 keping roti wholemeal', kcal: 160, p: 6, f: 3, c: 28 },
        { name: 'Kopi O kosong / teh O', kcal: 5, p: 0, f: 0, c: 1 },
      ], tip: 'Add cheese for extra protein.' },
    { id: 'mid', time: '10:00 AM', name: 'Mid-Morning', emoji: '🥤', kcal: 130,
      items: [
        { name: '1 scoop whey protein + water', kcal: 120, p: 25, f: 2, c: 2 },
      ], tip: 'Keeps you full until lunch.' },
    { id: 'lunch', time: '1:00 PM', name: 'Lunch', emoji: '🍗', kcal: 500,
      items: [
        { name: 'Nasi putih (¾ cup)', kcal: 190, p: 4, f: 0, c: 42 },
        { name: 'Ayam bakar (1 piece)', kcal: 200, p: 30, f: 8, c: 2 },
        { name: 'Sayur campur', kcal: 60, p: 2, f: 3, c: 5 },
        { name: 'Telur dadar (1 piece)', kcal: 90, p: 6, f: 7, c: 1 },
      ], tip: 'This is your biggest meal. Eat well here.' },
    { id: 'snack', time: '4:00 PM', name: 'Snack', emoji: '🍌', kcal: 160,
      items: [
        { name: '1 banana (pisang)', kcal: 90, p: 1, f: 0, c: 23 },
        { name: '10 almonds', kcal: 70, p: 3, f: 6, c: 1 },
      ], tip: 'Natural energy before evening workout.' },
    { id: 'dinner', time: '7:30 PM', name: 'Dinner', emoji: '🍽️', kcal: 430,
      items: [
        { name: 'Ikan / ayam bakar (grilled)', kcal: 200, p: 32, f: 7, c: 0 },
        { name: 'Bayam / kangkung goreng', kcal: 60, p: 3, f: 3, c: 4 },
        { name: 'Tauhu goreng (2 pieces)', kcal: 100, p: 8, f: 6, c: 3 },
        { name: 'Timun + sambal', kcal: 30, p: 1, f: 1, c: 4 },
      ], tip: 'No rice at dinner for best fat loss results.' },
  ],
}

// Pick the closest calorie tier
function closestTier(tiers, target) {
  const keys = Object.keys(tiers).map(Number).sort((a, b) => a - b)
  let best = keys[0]
  for (const k of keys) {
    if (Math.abs(k - target) < Math.abs(best - target)) best = k
  }
  return best
}

export function generateMealPlan(calTarget, gender) {
  const tiers = gender === 'female' ? femaleMeals : maleMeals
  const tier = closestTier(tiers, calTarget)
  return tiers[tier].map((m) => ({ ...m }))
}

export const malaysianCheatMeals = [
  { name: 'Nasi Lemak', note: 'With ayam goreng. Once a week max.' },
  { name: 'Roti Canai', note: '1 piece only. Choose kuah dhal over kari.' },
  { name: 'Char Kuey Teow', note: 'Ask for kurang minyak.' },
  { name: 'Satay', note: '8–10 sticks. Skip the nasi impit.' },
  { name: 'Chicken Rice', note: 'Roasted, not fried. Kurang nasi.' },
  { name: 'Mee Goreng Mamak', note: 'Small portion. Add telur mata.' },
  { name: 'Laksa', note: 'Asam laksa > curry laksa (less coconut milk).' },
]
