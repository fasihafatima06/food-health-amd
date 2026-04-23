const STORAGE_KEYS = {
  user: "cb_user",
  mealLog: "cb_meal_log",
  streak: "cb_streak",
  chat: "cb_chat",
  theme: "cb_theme",
};

const DEFAULT_USER = {
  name: "Arjun",
  age: 28,
  weight: 78,
  height: 176,
  gender: "male",
  activityLevel: "moderately_active",
  goal: "lose_weight",
  location: "Hyderabad",
  dailyCalorieTarget: 2100,
};

const MOODS = [
  { icon: "😴", label: "tired", tone: "Keep it light and easy." },
  { icon: "😐", label: "neutral", tone: "Balanced picks are best." },
  { icon: "😊", label: "good", tone: "You seem in a solid place." },
  { icon: "💪", label: "strong", tone: "High-protein options fit this mood." },
  { icon: "🤒", label: "unwell", tone: "Gentle, soothing dishes only." },
];

const MEAL_PERIODS = {
  breakfast: { label: "Morning", start: 5, end: 11 },
  lunch: { label: "Lunch time", start: 11, end: 16 },
  dinner: { label: "Evening", start: 16, end: 24 },
};

const FOOD_DATA = [
  {
    id: "pesarattu",
    name: "Pesarattu",
    category: "breakfast",
    calories: 185,
    macros: { protein: 11, carbs: 24, fat: 5 },
    fiber: 4,
    servingSize: "1 medium dosa",
    description: "Green gram dosa with ginger chutney style flavor and a light, filling finish.",
    tags: ["protein rich", "gluten light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥞",
  },
  {
    id: "vegetable-upma",
    name: "Vegetable Upma",
    category: "breakfast",
    calories: 240,
    macros: { protein: 6, carbs: 34, fat: 8 },
    fiber: 4,
    servingSize: "1 bowl",
    description: "Soft rava upma with vegetables, curry leaves, and mild tempering.",
    tags: ["comfort food", "easy digest"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1626200698467-8f9e6b1d3d15?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥣",
  },
  {
    id: "idli-steamed",
    name: "Idli (steamed)",
    category: "breakfast",
    calories: 128,
    macros: { protein: 4, carbs: 24, fat: 2 },
    fiber: 2,
    servingSize: "4 idlis",
    description: "Steamed idlis with coconut chutney and sambar-friendly simplicity.",
    tags: ["low oil", "light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍥",
  },
  {
    id: "ragi-dosa",
    name: "Ragi Dosa",
    category: "breakfast",
    calories: 210,
    macros: { protein: 7, carbs: 29, fat: 7 },
    fiber: 5,
    servingSize: "2 dosas",
    description: "Millet dosa with earthy flavor and a crisp edge.",
    tags: ["millet", "better choice"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1200&q=80",
    emoji: "🌾",
  },
  {
    id: "oats-upma",
    name: "Oats Upma",
    category: "breakfast",
    calories: 200,
    macros: { protein: 8, carbs: 28, fat: 6 },
    fiber: 6,
    servingSize: "1 bowl",
    description: "Oats cooked with vegetables for a lighter and more filling breakfast.",
    tags: ["high fiber", "light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    emoji: "🌾",
  },
  {
    id: "moong-dal-chilla",
    name: "Moong Dal Chilla",
    category: "breakfast",
    calories: 190,
    macros: { protein: 12, carbs: 20, fat: 6 },
    fiber: 4,
    servingSize: "2 chillas",
    description: "Savory lentil crepes with chutney and a strong protein profile.",
    tags: ["protein rich", "satiating"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1541518763669-27fef7c7b8d0?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥞",
  },
  {
    id: "vegetable-dalia",
    name: "Vegetable Daliya",
    category: "breakfast",
    calories: 215,
    macros: { protein: 7, carbs: 33, fat: 6 },
    fiber: 5,
    servingSize: "1 bowl",
    description: "Broken wheat porridge with vegetables and a gentle texture.",
    tags: ["heart light", "fiber"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥣",
  },
  {
    id: "poha",
    name: "Vegetable Poha",
    category: "breakfast",
    calories: 225,
    macros: { protein: 5, carbs: 34, fat: 7 },
    fiber: 3,
    servingSize: "1 plate",
    description: "Flattened rice with peanuts, curry leaves, and soft vegetables.",
    tags: ["classic", "quick"],
    isHealthierChoice: false,
    imageUrl: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0c?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍚",
  },
  {
    id: "veg-omelette",
    name: "Vegetable Omelette",
    category: "breakfast",
    calories: 230,
    macros: { protein: 14, carbs: 8, fat: 16 },
    fiber: 2,
    servingSize: "2 eggs",
    description: "Egg-based breakfast with onion, tomato, and capsicum.",
    tags: ["high protein", "quick"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍳",
  },
  {
    id: "methi-thepla",
    name: "Methi Thepla",
    category: "breakfast",
    calories: 260,
    macros: { protein: 7, carbs: 34, fat: 10 },
    fiber: 5,
    servingSize: "3 pieces",
    description: "Herbed flatbread with a soft bite and steady energy release.",
    tags: ["filling", "travel friendly"],
    isHealthierChoice: false,
    imageUrl: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=1200&q=80",
    emoji: "🫓",
  },
  {
    id: "rava-idli",
    name: "Rava Idli",
    category: "breakfast",
    calories: 170,
    macros: { protein: 5, carbs: 28, fat: 4 },
    fiber: 2,
    servingSize: "4 idlis",
    description: "Quick steamed semolina idlis with a soft, spongy texture.",
    tags: ["soft", "light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥟",
  },
  {
    id: "ragi-sangati-pappu-charu",
    name: "Ragi Sangati + Pappu Charu",
    category: "lunch",
    calories: 410,
    macros: { protein: 14, carbs: 58, fat: 11 },
    fiber: 8,
    servingSize: "1 bowl",
    description: "Ragi balls served with lentil soup for a hearty and traditional lunch.",
    tags: ["traditional", "filling"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍲",
  },
  {
    id: "brown-rice-veg-pulao",
    name: "Brown Rice Veg Pulao",
    category: "lunch",
    calories: 365,
    macros: { protein: 9, carbs: 56, fat: 10 },
    fiber: 7,
    servingSize: "1 plate",
    description: "Brown rice pulao with mixed vegetables and a lighter flavor profile.",
    tags: ["better choice", "balanced"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍛",
  },
  {
    id: "dal-tadka-phulka",
    name: "Dal Tadka + Phulka",
    category: "lunch",
    calories: 340,
    macros: { protein: 16, carbs: 45, fat: 10 },
    fiber: 8,
    servingSize: "2 phulkas + dal",
    description: "Simple dal with soft phulkas and a comforting tempering.",
    tags: ["classic", "protein"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍜",
  },
  {
    id: "gongura-pappu-rice",
    name: "Gongura Pappu + Rice",
    category: "lunch",
    calories: 390,
    macros: { protein: 12, carbs: 60, fat: 10 },
    fiber: 6,
    servingSize: "1 plate",
    description: "Tangy gongura lentils with rice, bold and unmistakably local.",
    tags: ["signature", "tangy"],
    isHealthierChoice: false,
    imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍚",
  },
  {
    id: "tomato-pappu-rice",
    name: "Tomato Pappu + Rice",
    category: "lunch",
    calories: 375,
    macros: { protein: 11, carbs: 58, fat: 9 },
    fiber: 6,
    servingSize: "1 plate",
    description: "Tomato-based dal with rice for a warm, sharp, satisfying meal.",
    tags: ["comfort", "sour-sweet"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍅",
  },
  {
    id: "bagara-baingan-light",
    name: "Bagara Baingan (light)",
    category: "lunch",
    calories: 310,
    macros: { protein: 7, carbs: 20, fat: 22 },
    fiber: 5,
    servingSize: "1 bowl",
    description: "Smaller-oil version of the classic brinjal curry with a rich sesame taste.",
    tags: ["hyderabadi", "lightened"],
    isHealthierChoice: false,
    imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍆",
  },
  {
    id: "mixed-sprouts-bowl",
    name: "Mixed Sprouts Bowl",
    category: "lunch",
    calories: 260,
    macros: { protein: 16, carbs: 22, fat: 8 },
    fiber: 8,
    servingSize: "1 bowl",
    description: "Sprouts, onions, lemon, and spices for a bright protein-heavy meal.",
    tags: ["high protein", "fresh"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
    emoji: "🌱",
  },
  {
    id: "paneer-bhurji-light",
    name: "Paneer Bhurji (light)",
    category: "lunch",
    calories: 335,
    macros: { protein: 19, carbs: 12, fat: 22 },
    fiber: 3,
    servingSize: "1 bowl",
    description: "Crumbled paneer cooked with vegetables in a lighter spice mix.",
    tags: ["protein rich", "satisfying"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
    emoji: "🧀",
  },
  {
    id: "palak-paneer-light",
    name: "Palak Paneer (light)",
    category: "lunch",
    calories: 320,
    macros: { protein: 18, carbs: 14, fat: 20 },
    fiber: 5,
    servingSize: "1 bowl",
    description: "Spinach and paneer in a lighter gravy with a smooth finish.",
    tags: ["iron friendly", "protein"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥬",
  },
  {
    id: "hyderabadi-veg-shorba",
    name: "Hyderabadi Veg Shorba",
    category: "lunch",
    calories: 180,
    macros: { protein: 5, carbs: 16, fat: 9 },
    fiber: 4,
    servingSize: "1 bowl",
    description: "Thin, spiced vegetable soup with a warm Hyderabadi profile.",
    tags: ["light", "soothing"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥣",
  },
  {
    id: "hyderabadi-chicken-shorba",
    name: "Hyderabadi Chicken Shorba",
    category: "lunch",
    calories: 220,
    macros: { protein: 20, carbs: 8, fat: 10 },
    fiber: 2,
    servingSize: "1 bowl",
    description: "Clear chicken soup with mild spice and a comforting finish.",
    tags: ["protein rich", "light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍲",
  },
  {
    id: "vegetable-khichdi",
    name: "Vegetable Khichdi",
    category: "lunch",
    calories: 295,
    macros: { protein: 10, carbs: 46, fat: 8 },
    fiber: 6,
    servingSize: "1 bowl",
    description: "Soft rice and lentil khichdi with vegetables, gentle and filling.",
    tags: ["comfort", "easy digest"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍚",
  },
  {
    id: "jowar-roti-mixed-sabzi",
    name: "Jowar Roti + Mixed Sabzi",
    category: "dinner",
    calories: 345,
    macros: { protein: 9, carbs: 48, fat: 11 },
    fiber: 8,
    servingSize: "2 rotis + sabzi",
    description: "Millet rotis with mixed vegetables for a grounding dinner plate.",
    tags: ["fiber rich", "balanced"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1613145997970-db84a7975fbb?auto=format&fit=crop&w=1200&q=80",
    emoji: "🫓",
  },
  {
    id: "bajra-roti-dal",
    name: "Bajra Roti + Dal",
    category: "dinner",
    calories: 330,
    macros: { protein: 13, carbs: 44, fat: 10 },
    fiber: 7,
    servingSize: "2 rotis + dal",
    description: "Pearl millet rotis paired with a simple dal for a calm evening meal.",
    tags: ["warm", "filling"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍛",
  },
  {
    id: "vegetable-moong-khichdi",
    name: "Vegetable Moong Khichdi",
    category: "dinner",
    calories: 290,
    macros: { protein: 12, carbs: 42, fat: 8 },
    fiber: 5,
    servingSize: "1 bowl",
    description: "Soft moong khichdi with vegetables, ideal when you want something gentle.",
    tags: ["easy digest", "light"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥣",
  },
  {
    id: "tandoori-chicken-no-skin",
    name: "Tandoori Chicken (no skin)",
    category: "dinner",
    calories: 285,
    macros: { protein: 31, carbs: 7, fat: 14 },
    fiber: 1,
    servingSize: "2 pieces",
    description: "Smoky, spiced chicken with high protein and no skin.",
    tags: ["high protein", "grilled"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍗",
  },
  {
    id: "grilled-fish-tikka",
    name: "Grilled Fish Tikka",
    category: "dinner",
    calories: 260,
    macros: { protein: 29, carbs: 4, fat: 13 },
    fiber: 1,
    servingSize: "1 plate",
    description: "Fish tikka with a smoky finish and a clean protein hit.",
    tags: ["high protein", "lean"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    emoji: "🐟",
  },
  {
    id: "dalia-roti-sabzi",
    name: "Dalia Roti + Sabzi",
    category: "dinner",
    calories: 300,
    macros: { protein: 10, carbs: 40, fat: 9 },
    fiber: 6,
    servingSize: "2 rotis + sabzi",
    description: "A softer grain dinner that stays light without feeling sparse.",
    tags: ["calm dinner", "fiber"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=1200&q=80",
    emoji: "🫓",
  },
  {
    id: "stuffed-methi-jawar-roti",
    name: "Stuffed Methi Jawar Roti",
    category: "dinner",
    calories: 315,
    macros: { protein: 9, carbs: 41, fat: 11 },
    fiber: 7,
    servingSize: "2 rotis",
    description: "Methi-stuffed jowar rotis with a subtle bitter edge and good fiber.",
    tags: ["fiber rich", "traditional"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1613145997970-db84a7975fbb?auto=format&fit=crop&w=1200&q=80",
    emoji: "🌿",
  },
  {
    id: "hyderabadi-chicken-sorba",
    name: "Hyderabadi Chicken Sorba",
    category: "dinner",
    calories: 210,
    macros: { protein: 18, carbs: 8, fat: 10 },
    fiber: 2,
    servingSize: "1 bowl",
    description: "Gentle soup that sits well late in the day.",
    tags: ["light", "soothing"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    emoji: "🍲",
  },
  {
    id: "paneer-tikka-dinner",
    name: "Paneer Tikka",
    category: "dinner",
    calories: 275,
    macros: { protein: 20, carbs: 9, fat: 17 },
    fiber: 2,
    servingSize: "6 pieces",
    description: "Paneer cubes grilled in spice marinade for a richer dinner choice.",
    tags: ["protein rich", "grilled"],
    isHealthierChoice: false,
    imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1200&q=80",
    emoji: "🧀",
  },
  {
    id: "veg-soup-bowl",
    name: "Vegetable Soup Bowl",
    category: "dinner",
    calories: 140,
    macros: { protein: 4, carbs: 16, fat: 6 },
    fiber: 4,
    servingSize: "1 bowl",
    description: "Light vegetable soup when you want the easiest possible dinner.",
    tags: ["very light", "low calorie"],
    isHealthierChoice: true,
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    emoji: "🥣",
  },
];

const state = {
  user: loadOrSeedUser(),
  mealLog: loadOrSeedMealLog(),
  streak: loadOrSeedNumber(STORAGE_KEYS.streak, 3),
  chat: loadOrSeedChat(),
  theme: loadTheme(),
  openCategory: null,
  expandedFoodIds: new Set(),
  selectedMood: "neutral",
  typing: false,
};

const els = {
  greeting: document.getElementById("greeting"),
  dateLine: document.getElementById("dateLine"),
  mealBadge: document.getElementById("mealBadge"),
  streakPill: document.getElementById("streakPill"),
  consumedKcal: document.getElementById("consumedKcal"),
  targetKcal: document.getElementById("targetKcal"),
  remainingKcal: document.getElementById("remainingKcal"),
  progressFill: document.getElementById("progressFill"),
  breakdownLine: document.getElementById("breakdownLine"),
  categoryGrid: document.getElementById("categoryGrid"),
  foodsGrid: document.getElementById("foodsGrid"),
  foodsEyebrow: document.getElementById("foodsEyebrow"),
  foodsTitle: document.getElementById("foodsTitle"),
  foodsHint: document.getElementById("foodsHint"),
  chatBox: document.getElementById("chatBox"),
  chatForm: document.getElementById("chatForm"),
  chatInput: document.getElementById("chatInput"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  moodRow: document.getElementById("moodRow"),
  chipRow: document.getElementById("chipRow"),
};

function loadSafe(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveSafe(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function loadOrSeedUser() {
  const existing = loadSafe(STORAGE_KEYS.user, null);
  if (existing) {
    return { ...DEFAULT_USER, ...existing };
  }
  saveSafe(STORAGE_KEYS.user, DEFAULT_USER);
  return DEFAULT_USER;
}

function getTodayKey() {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

function loadOrSeedMealLog() {
  const existing = loadSafe(STORAGE_KEYS.mealLog, null);
  if (existing && Array.isArray(existing)) {
    return existing;
  }
  const today = getTodayKey();
  const y1 = new Date();
  y1.setDate(y1.getDate() - 1);
  const y2 = new Date();
  y2.setDate(y2.getDate() - 2);
  const mealLog = [
    {
      date: y2.toISOString().slice(0, 10),
      entries: [
        { id: "pesarattu", name: "Pesarattu", category: "breakfast", calories: 185 },
        { id: "dal-tadka-phulka", name: "Dal Tadka + Phulka", category: "lunch", calories: 340 },
      ],
    },
    {
      date: y1.toISOString().slice(0, 10),
      entries: [
        { id: "idli-steamed", name: "Idli (steamed)", category: "breakfast", calories: 128 },
        { id: "vegetable-khichdi", name: "Vegetable Khichdi", category: "lunch", calories: 295 },
      ],
    },
    {
      date: today,
      entries: [{ id: "pesarattu", name: "Pesarattu", category: "breakfast", calories: 185 }],
    },
  ];
  saveSafe(STORAGE_KEYS.mealLog, mealLog);
  return mealLog;
}

function loadOrSeedChat() {
  const existing = loadSafe(STORAGE_KEYS.chat, null);
  if (existing && Array.isArray(existing)) {
    return existing;
  }
  const initial = [
    {
      role: "bot",
      text: "Vanakam, Arjun. Ask me what to eat, pick a low-calorie dish, or tell me how you feel.",
    },
  ];
  saveSafe(STORAGE_KEYS.chat, initial);
  return initial;
}

function loadOrSeedNumber(key, fallback) {
  const existing = loadSafe(key, null);
  if (typeof existing === "number") {
    return existing;
  }
  saveSafe(key, fallback);
  return fallback;
}

function loadTheme() {
  const saved = loadSafe(STORAGE_KEYS.theme, null);
  return saved === "dark" ? "dark" : "light";
}

function getCurrentPeriod() {
  const hour = new Date().getHours();
  if (hour >= MEAL_PERIODS.breakfast.start && hour < MEAL_PERIODS.breakfast.end) return "breakfast";
  if (hour >= MEAL_PERIODS.lunch.start && hour < MEAL_PERIODS.lunch.end) return "lunch";
  return "dinner";
}

function getPeriodLabel(period) {
  return MEAL_PERIODS[period].label;
}

function getTodayEntry() {
  const today = getTodayKey();
  let entry = state.mealLog.find((day) => day.date === today);
  if (!entry) {
    entry = { date: today, entries: [] };
    state.mealLog.push(entry);
  }
  return entry;
}

function getMealTotals() {
  const today = getTodayEntry();
  const totals = { breakfast: 0, lunch: 0, dinner: 0 };
  for (const item of today.entries) {
    if (totals[item.category] !== undefined) {
      totals[item.category] += item.calories;
    }
  }
  const consumed = totals.breakfast + totals.lunch + totals.dinner;
  const target = state.user.dailyCalorieTarget;
  return {
    totals,
    consumed,
    target,
    remaining: Math.max(target - consumed, 0),
    percent: (consumed / target) * 100,
  };
}

function formatDateLine() {
  const date = new Date();
  const dayName = date.toLocaleDateString(undefined, { weekday: "long" });
  const month = date.toLocaleDateString(undefined, { month: "long" });
  const day = date.toLocaleDateString(undefined, { day: "numeric" });
  const year = date.toLocaleDateString(undefined, { year: "numeric" });
  return `${dayName}, ${month} ${day}, ${year}`;
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
  state.theme = theme;
  saveSafe(STORAGE_KEYS.theme, theme);
  els.themeIcon.textContent = theme === "dark" ? "◑" : "◐";
}

function moodLabel() {
  return MOODS.find((mood) => mood.label === state.selectedMood) || MOODS[1];
}

function getFoodById(id) {
  return FOOD_DATA.find((food) => food.id === id);
}

function renderHero() {
  const period = getCurrentPeriod();
  const stats = getMealTotals();
  els.greeting.textContent = `Vanakam, ${state.user.name}!`;
  els.dateLine.textContent = formatDateLine();
  els.mealBadge.textContent = getPeriodLabel(period);
  els.streakPill.textContent = `${state.streak} day streak 🔥`;
  els.consumedKcal.textContent = `${stats.consumed} kcal`;
  els.targetKcal.textContent = `${stats.target} kcal`;
  els.remainingKcal.textContent = `${stats.remaining} kcal`;
  els.breakdownLine.textContent = `B: ${stats.totals.breakfast} · L: ${stats.totals.lunch} · D: ${stats.totals.dinner}`;

  const width = Math.min(stats.percent, 100);
  els.progressFill.style.width = `${width}%`;
  if (stats.percent > 95) {
    els.progressFill.style.background = "var(--red)";
  } else if (stats.percent >= 70) {
    els.progressFill.style.background = "var(--amber)";
  } else {
    els.progressFill.style.background = "var(--green)";
  }
}

function renderCategories() {
  const period = getCurrentPeriod();
  const categories = [
    { id: "breakfast", title: "Breakfast", hint: "1.6 - 4 km walk energy", kcal: "320 - 520 kcal" },
    { id: "lunch", title: "Lunch", hint: "Balanced midday meal", kcal: "380 - 650 kcal" },
    { id: "dinner", title: "Dinner", hint: "Light and steady", kcal: "240 - 480 kcal" },
  ];

  els.categoryGrid.innerHTML = categories
    .map((category) => {
      const active = state.openCategory === category.id ? "active" : "";
      const now = period === category.id ? "Now" : "";
      return `
        <button class="category-card ${active}" data-category="${category.id}" type="button">
          <div class="category-top">
            <div class="category-name">${category.title}</div>
            <div class="food-period">${now}</div>
          </div>
          <div class="category-kcal">${category.hint}</div>
          <div class="category-kcal">${category.kcal}</div>
        </button>
      `;
    })
    .join("");
}

function renderFoods() {
  if (!state.openCategory) {
    els.foodsGrid.classList.remove("visible");
    els.foodsGrid.innerHTML = "";
    els.foodsEyebrow.textContent = "Breakfast options";
    els.foodsTitle.textContent = "Choose a dish";
    els.foodsHint.textContent = "Open a meal category to browse dishes.";
    return;
  }

  const periodFoods = FOOD_DATA.filter((food) => food.category === state.openCategory);
  const label = getPeriodLabel(state.openCategory);
  els.foodsGrid.classList.add("visible");
  els.foodsEyebrow.textContent = `${label} options`;
  els.foodsTitle.textContent = `${label} dishes`;
  els.foodsHint.textContent = `Tap a card for more detail or add it to today instantly.`;
  els.foodsGrid.innerHTML = periodFoods
    .map((food) => {
      const expanded = state.expandedFoodIds.has(food.id) ? "expanded" : "";
      const image = food.imageUrl
        ? `<img src="${food.imageUrl}" alt="${food.name}" data-emoji="${food.emoji}" />`
        : `<div class="food-fallback">${food.emoji}</div>`;
      return `
        <article class="food-card ${expanded}" data-food="${food.id}">
          <div class="food-image">
            ${image}
          </div>
          <div class="food-body">
            <div class="food-head">
              <div>
                <h3 class="food-name">${food.name}</h3>
                <div class="serving">${food.servingSize}</div>
              </div>
              <div class="calories">${food.calories} kcal</div>
            </div>
            <div class="macro-row">
              <span class="macro">P ${food.macros.protein}g</span>
              <span class="macro">C ${food.macros.carbs}g</span>
              <span class="macro">F ${food.macros.fat}g</span>
              <span class="macro">Fiber ${food.fiber}g</span>
            </div>
            <div class="tag-row">
              ${food.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              ${food.isHealthierChoice ? `<span class="badge">Better choice</span>` : ""}
            </div>
            <p class="desc">${food.description}</p>
            <div class="food-actions">
              <button class="detail-btn" type="button" data-action="toggle">Details</button>
              <button class="add-btn" type="button" data-action="add">Add to today</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderChat() {
  els.chatBox.innerHTML = state.chat
    .map(
      (message) => `
        <div class="message ${message.role}">
          <div class="bubble">${escapeHtml(message.text)}</div>
        </div>
      `,
    )
    .join("");
  els.chatBox.scrollTop = els.chatBox.scrollHeight;
}

function renderMoodRow() {
  els.moodRow.innerHTML = MOODS.map(
    (mood) => `
      <button type="button" class="mood-btn ${state.selectedMood === mood.label ? "active" : ""}" data-mood="${mood.label}">
        ${mood.icon}
      </button>
    `,
  ).join("");
}

function renderAll() {
  renderHero();
  renderCategories();
  renderFoods();
  renderMoodRow();
  renderChat();
}

function addMeal(foodId) {
  const food = getFoodById(foodId);
  if (!food) return;
  const today = getTodayEntry();
  today.entries.push({
    id: food.id,
    name: food.name,
    category: food.category,
    calories: food.calories,
  });
  saveSafe(STORAGE_KEYS.mealLog, state.mealLog);
  renderHero();
}

function addChatMessage(role, text) {
  state.chat.push({ role, text });
  saveSafe(STORAGE_KEYS.chat, state.chat);
  renderChat();
}

function addTypingMessage() {
  const typingId = "typing";
  const existing = document.getElementById(typingId);
  if (existing) return;
  const row = document.createElement("div");
  row.className = "message bot";
  row.id = typingId;
  row.innerHTML = `<div class="bubble typing">Typing...</div>`;
  els.chatBox.appendChild(row);
  els.chatBox.scrollTop = els.chatBox.scrollHeight;
}

function removeTypingMessage() {
  const existing = document.getElementById("typing");
  if (existing) existing.remove();
}

function getContext() {
  const stats = getMealTotals();
  return {
    user: state.user,
    mealTotals: stats,
    period: getCurrentPeriod(),
    selectedMood: state.selectedMood,
    streak: state.streak,
    foods: FOOD_DATA,
  };
}

function getBotResponse(input, context) {
  const text = input.toLowerCase().trim();
  const mood = MOODS.find((item) => item.label === context.selectedMood) || MOODS[1];
  const currentPeriod = context.period;
  const periodFoods = FOOD_DATA.filter((food) => food.category === currentPeriod);
  const lowCal = [...FOOD_DATA].sort((a, b) => a.calories - b.calories).slice(0, 4);
  const highProtein = [...FOOD_DATA].sort((a, b) => b.macros.protein - a.macros.protein).slice(0, 4);

  const has = (list) => list.some((word) => text.includes(word));
  const nameHit = FOOD_DATA.find((food) => text.includes(food.name.toLowerCase().replace(/[()]/g, "")) || text.includes(food.id.replace(/-/g, " ")));

  let response;

  if (has(["hi", "hello", "hey", "vanakam"])) {
    response = `Vanakam ${context.user.name}. I can suggest a meal, explain a dish, or check your calories.`;
  } else if (has(["what should i eat", "what to eat", "eat now", "suggest"])) {
    const pick = periodFoods.find((food) => food.isHealthierChoice) || periodFoods[0];
    response = `For ${getPeriodLabel(currentPeriod).toLowerCase()}, ${pick.name} is a clean pick at ${pick.calories} kcal.`;
  } else if (has(["low calorie", "light", "less calories"])) {
    response = `Lower calorie picks right now: ${lowCal.map((food) => `${food.name} (${food.calories})`).join(", ")}.`;
  } else if (has(["high protein", "protein"])) {
    response = `Higher protein options: ${highProtein.map((food) => `${food.name} (${food.macros.protein}g protein)`).join(", ")}.`;
  } else if (has(["heavy", "full", "stuffed", "bloat"])) {
    response = "If you feel heavy, go for soup, idli, shorba, or a lighter lunch portion and keep the next meal smaller.";
  } else if (has(["unwell", "sick", "fever", "cold", "nausea"])) {
    response = "If you feel unwell, choose soft foods like shorba, idli, khichdi, or light soup and keep spice low.";
  } else if (has(["calorie", "kcal", "how much", "remaining"])) {
    response = `You have ${context.mealTotals.remaining} kcal left today from a ${context.mealTotals.target} kcal target.`;
  } else if (has(["streak"])) {
    response = `Your streak is ${context.streak} day streak. Keep one logged meal each day to maintain it.`;
  } else if (nameHit) {
    response = `${nameHit.name} is ${nameHit.calories} kcal, with P ${nameHit.macros.protein}g, C ${nameHit.macros.carbs}g, and F ${nameHit.macros.fat}g.`;
  } else {
    response = `I can help with calories, dish info, or the best meal for this period. Try asking about ${getPeriodLabel(currentPeriod).toLowerCase()} picks.`;
  }

  return `${response} ${mood.tone}`.trim();
}

function queueBotReply(userText) {
  const context = getContext();
  addTypingMessage();
  window.setTimeout(() => {
    removeTypingMessage();
    const reply = getBotResponse(userText, context);
    addChatMessage("bot", reply);
  }, 800);
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function handleClick(event) {
  const categoryBtn = event.target.closest("[data-category]");
  if (categoryBtn) {
    const category = categoryBtn.dataset.category;
    state.openCategory = state.openCategory === category ? null : category;
    state.expandedFoodIds.clear();
    renderCategories();
    renderFoods();
    return;
  }

  const foodCard = event.target.closest("[data-food]");
  if (foodCard) {
    const foodId = foodCard.dataset.food;
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "add") {
      addMeal(foodId);
      return;
    }
    if (action?.dataset.action === "toggle" || !action) {
      if (state.expandedFoodIds.has(foodId)) {
        state.expandedFoodIds.delete(foodId);
      } else {
        state.expandedFoodIds.add(foodId);
      }
      renderFoods();
      return;
    }
  }

  const moodBtn = event.target.closest("[data-mood]");
  if (moodBtn) {
    state.selectedMood = moodBtn.dataset.mood;
    renderMoodRow();
    return;
  }

  const chip = event.target.closest(".chip");
  if (chip) {
    els.chatInput.value = chip.textContent.trim();
    els.chatInput.focus();
  }
}

function setupImageFallbacks() {
  document.addEventListener("error", (event) => {
    const img = event.target;
    if (img && img.tagName === "IMG") {
      const emoji = img.dataset.emoji || "🍽️";
      const fallback = document.createElement("div");
      fallback.className = "food-fallback";
      fallback.textContent = emoji;
      img.replaceWith(fallback);
    }
  }, true);
}

function bindEvents() {
  document.addEventListener("click", handleClick);
  els.themeToggle.addEventListener("click", () => {
    setTheme(state.theme === "dark" ? "light" : "dark");
  });
  els.chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = els.chatInput.value.trim();
    if (!text) return;
    addChatMessage("user", text);
    els.chatInput.value = "";
    queueBotReply(text);
  });
}

function bootstrap() {
  setTheme(state.theme);
  bindEvents();
  setupImageFallbacks();
  renderAll();
  if (state.chat.length === 1) {
    window.setTimeout(() => {
      if (state.chat.length === 1) {
        addChatMessage("bot", "Pick a meal above or ask me what fits your day best.");
      }
    }, 400);
  }
}

bootstrap();
