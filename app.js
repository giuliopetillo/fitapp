/* Generato da src/app.jsx con tools/build.js: non modificare a mano */
const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} = React;
const localDate = () => {
  const d = new Date();
  return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, '0'), "-").concat(String(d.getDate()).padStart(2, '0'));
};
let TODAY = localDate();
const shortDate = d => new Date(d + "T12:00:00").toLocaleDateString("it-IT", {
  day: "numeric",
  month: "short"
});
const fmtHMS = s => "".concat(String(Math.floor(s / 3600)).padStart(2, '0'), ":").concat(String(Math.floor(s % 3600 / 60)).padStart(2, '0'), ":").concat(String(s % 60).padStart(2, '0'));
const fmtMS = s => "".concat(String(Math.floor(s / 60)).padStart(2, '0'), ":").concat(String(s % 60).padStart(2, '0'));
const daysUntil = d => Math.ceil((new Date(d) - new Date()) / 86400000);
const dateLabel = d => new Date(d + "T12:00:00").toLocaleDateString("it-IT", {
  weekday: "short",
  day: "numeric",
  month: "short"
});
const round1 = n => Math.round(n * 10) / 10;
const G = {
  bg: "#08080E",
  surface: "#111118",
  border: "#1E1E2E",
  amber: "#FBBF24",
  amberDim: "#FBBF2415",
  text: "#E0E0EE",
  muted: "#555566",
  blue: "#3B82F6",
  green: "#10B981",
  purple: "#8B5CF6",
  red: "#F87171"
};
const DEFAULT_GOALS = {
  startWeight: 86,
  startDate: "2026-04-25",
  targetWeight: 81,
  targetDate: "2026-06-15",
  targetBf: 13
};
const LOCAL_FOODS = [{
  id: "lf1",
  name: "Petto di pollo",
  kcal100: 165,
  p100: 31,
  c100: 0,
  f100: 3.6
}, {
  id: "lf2",
  name: "Petto di tacchino",
  kcal100: 157,
  p100: 24,
  c100: 0,
  f100: 1
}, {
  id: "lf3",
  name: "Salmone",
  kcal100: 208,
  p100: 20,
  c100: 0,
  f100: 13
}, {
  id: "lf4",
  name: "Merluzzo / Nasello",
  kcal100: 82,
  p100: 18,
  c100: 0,
  f100: 0.7
}, {
  id: "lf5",
  name: "Tonno al naturale",
  kcal100: 103,
  p100: 23,
  c100: 0,
  f100: 1
}, {
  id: "lf6",
  name: "Sgombro al naturale",
  kcal100: 139,
  p100: 19,
  c100: 0,
  f100: 7
}, {
  id: "lf7",
  name: "Uova intere",
  kcal100: 155,
  p100: 13,
  c100: 1,
  f100: 11
}, {
  id: "lf8",
  name: "Albumi d'uovo",
  kcal100: 52,
  p100: 11,
  c100: 0.7,
  f100: 0.2
}, {
  id: "lf9",
  name: "Fiocchi di latte",
  kcal100: 98,
  p100: 11,
  c100: 3,
  f100: 4
}, {
  id: "lf10",
  name: "Yogurt greco 0%",
  kcal100: 57,
  p100: 10,
  c100: 4,
  f100: 0.2
}, {
  id: "lf11",
  name: "Tofu",
  kcal100: 76,
  p100: 8,
  c100: 1.9,
  f100: 4.8
}, {
  id: "lf12",
  name: "Vitellone magro",
  kcal100: 158,
  p100: 22,
  c100: 0,
  f100: 7
}, {
  id: "lf13",
  name: "Whey Protein Isolate",
  kcal100: 380,
  p100: 87,
  c100: 4,
  f100: 1
}, {
  id: "lf14",
  name: "Seitan",
  kcal100: 125,
  p100: 25,
  c100: 4,
  f100: 2
}, {
  id: "lf15",
  name: "Orata filetti",
  kcal100: 100,
  p100: 19,
  c100: 0,
  f100: 3
}, {
  id: "lf16",
  name: "Sogliola",
  kcal100: 83,
  p100: 17,
  c100: 0,
  f100: 1.2
}, {
  id: "lf20",
  name: "Riso bianco (crudo)",
  kcal100: 350,
  p100: 7,
  c100: 79,
  f100: 0.6
}, {
  id: "lf21",
  name: "Riso bianco (cotto)",
  kcal100: 130,
  p100: 2.7,
  c100: 28,
  f100: 0.3
}, {
  id: "lf22",
  name: "Pasta semola (cruda)",
  kcal100: 350,
  p100: 13,
  c100: 70,
  f100: 1.5
}, {
  id: "lf23",
  name: "Pasta semola (cotta)",
  kcal100: 158,
  p100: 5.8,
  c100: 31,
  f100: 0.9
}, {
  id: "lf24",
  name: "Pasta integrale (cotta)",
  kcal100: 149,
  p100: 5.5,
  c100: 28,
  f100: 1.1
}, {
  id: "lf25",
  name: "Farro (cotto)",
  kcal100: 130,
  p100: 5,
  c100: 26,
  f100: 0.7
}, {
  id: "lf26",
  name: "Quinoa (cotta)",
  kcal100: 120,
  p100: 4.4,
  c100: 22,
  f100: 1.9
}, {
  id: "lf27",
  name: "Patate",
  kcal100: 77,
  p100: 2,
  c100: 17,
  f100: 0.1
}, {
  id: "lf28",
  name: "Patate dolci",
  kcal100: 86,
  p100: 1.6,
  c100: 20,
  f100: 0.1
}, {
  id: "lf29",
  name: "Farina d'avena",
  kcal100: 379,
  p100: 13,
  c100: 66,
  f100: 7
}, {
  id: "lf30",
  name: "Fiocchi d'avena",
  kcal100: 368,
  p100: 13,
  c100: 63,
  f100: 7
}, {
  id: "lf31",
  name: "Pane integrale",
  kcal100: 224,
  p100: 9,
  c100: 41,
  f100: 3
}, {
  id: "lf32",
  name: "Gallette di riso",
  kcal100: 381,
  p100: 7,
  c100: 82,
  f100: 2
}, {
  id: "lf33",
  name: "Cornflakes",
  kcal100: 357,
  p100: 7,
  c100: 84,
  f100: 0.6
}, {
  id: "lf34",
  name: "Muesli",
  kcal100: 345,
  p100: 9,
  c100: 64,
  f100: 7
}, {
  id: "lf40",
  name: "Insalata mista",
  kcal100: 15,
  p100: 1.2,
  c100: 2.2,
  f100: 0.2
}, {
  id: "lf41",
  name: "Zucchine",
  kcal100: 17,
  p100: 1.2,
  c100: 3.1,
  f100: 0.3
}, {
  id: "lf42",
  name: "Broccoli",
  kcal100: 34,
  p100: 2.8,
  c100: 7,
  f100: 0.4
}, {
  id: "lf43",
  name: "Spinaci",
  kcal100: 23,
  p100: 2.9,
  c100: 3.6,
  f100: 0.4
}, {
  id: "lf44",
  name: "Pomodori",
  kcal100: 18,
  p100: 0.9,
  c100: 3.9,
  f100: 0.2
}, {
  id: "lf45",
  name: "Cetrioli",
  kcal100: 16,
  p100: 0.7,
  c100: 3.6,
  f100: 0.1
}, {
  id: "lf46",
  name: "Peperoni",
  kcal100: 31,
  p100: 1,
  c100: 6,
  f100: 0.3
}, {
  id: "lf47",
  name: "Cavolfiore",
  kcal100: 25,
  p100: 1.9,
  c100: 5,
  f100: 0.3
}, {
  id: "lf48",
  name: "Fagiolini",
  kcal100: 31,
  p100: 1.8,
  c100: 7,
  f100: 0.1
}, {
  id: "lf49",
  name: "Asparagi",
  kcal100: 20,
  p100: 2.2,
  c100: 3.7,
  f100: 0.1
}, {
  id: "lf50",
  name: "Funghi champignon",
  kcal100: 22,
  p100: 3.1,
  c100: 3.3,
  f100: 0.3
}, {
  id: "lf55",
  name: "Mela",
  kcal100: 52,
  p100: 0.3,
  c100: 14,
  f100: 0.2
}, {
  id: "lf56",
  name: "Banana",
  kcal100: 89,
  p100: 1.1,
  c100: 23,
  f100: 0.3
}, {
  id: "lf57",
  name: "Arancia",
  kcal100: 47,
  p100: 0.9,
  c100: 12,
  f100: 0.1
}, {
  id: "lf58",
  name: "Fragole",
  kcal100: 33,
  p100: 0.7,
  c100: 8,
  f100: 0.3
}, {
  id: "lf59",
  name: "Kiwi",
  kcal100: 61,
  p100: 1.1,
  c100: 15,
  f100: 0.5
}, {
  id: "lf60",
  name: "Pera",
  kcal100: 57,
  p100: 0.4,
  c100: 15,
  f100: 0.1
}, {
  id: "lf65",
  name: "Olio EVO",
  kcal100: 884,
  p100: 0,
  c100: 0,
  f100: 100
}, {
  id: "lf66",
  name: "Mandorle",
  kcal100: 579,
  p100: 21,
  c100: 22,
  f100: 50
}, {
  id: "lf67",
  name: "Noci",
  kcal100: 654,
  p100: 15,
  c100: 14,
  f100: 65
}, {
  id: "lf68",
  name: "Burro di arachidi",
  kcal100: 588,
  p100: 25,
  c100: 20,
  f100: 50
}, {
  id: "lf70",
  name: "Latte scremato",
  kcal100: 35,
  p100: 3.5,
  c100: 5,
  f100: 0.1
}, {
  id: "lf71",
  name: "Latte di soia",
  kcal100: 33,
  p100: 3.3,
  c100: 2.3,
  f100: 1.6
}, {
  id: "lf80",
  name: "Maltodestrine",
  kcal100: 380,
  p100: 0,
  c100: 95,
  f100: 0
}, {
  id: "lf81",
  name: "Creatina monoidrato",
  kcal100: 0,
  p100: 0,
  c100: 0,
  f100: 0
}];
const MEAL_TYPES = ["Colazione", "Pranzo", "Spuntino", "Cena", "Extra"];
const DIET = {
  A: {
    label: "Alto Carbo",
    kcal: 2150,
    macros: {
      p: 139,
      c: 207,
      f: 62
    },
    meals: [{
      id: "a-col",
      name: "Colazione",
      icon: "☀️",
      kcal: 280,
      items: ["Yogurt greco 0% — 170g", "Cornflakes — 30g"],
      alt: "Alt 1: Albumi 170g + Farina avena 30g\nAlt 2: Latte scremato 250g + Cornflakes 30g + Whey 10g"
    }, {
      id: "a-pra",
      name: "Pranzo",
      icon: "🍽️",
      kcal: 490,
      items: ["Riso — 70g", "Petto di pollo — 200g", "Verdura — 250g"],
      alt: "Riso → Pasta integrale / Farro / Quinoa / Patate 270g\nPollo → Merluzzo / Tonno 150g"
    }, {
      id: "a-spu",
      name: "Spuntino",
      icon: "🍎",
      kcal: 280,
      items: ["Frutta fresca — 200g", "Gallette riso — 20g", "Mandorle — 20g"],
      alt: "Mandorle → Noci / Burro di arachidi"
    }, {
      id: "a-cen",
      name: "Cena",
      icon: "🌙",
      kcal: 590,
      items: ["Riso — 70g", "Salmone — 200g", "Verdura — 250g"],
      alt: "Salmone → Uova intere 180g / Fiocchi latte 250g / Orata 200g"
    }, {
      id: "a-int",
      name: "Integrazione",
      icon: "💊",
      kcal: 510,
      items: ["Olio EVO — 30g", "Creatina — 5g post-WO", "Maltodestrine — 20g pre-WO", "Whey — 20g post-WO"],
      alt: "A colazione: multivitaminico + omega 3"
    }]
  },
  B: {
    label: "Basso Carbo",
    kcal: 1570,
    macros: {
      p: 157,
      c: 57,
      f: 47
    },
    meals: [{
      id: "b-col",
      name: "Colazione",
      icon: "☀️",
      kcal: 280,
      items: ["Yogurt greco 0% — 170g", "Cornflakes — 30g"],
      alt: "Albumi 170g + Farina avena 30g"
    }, {
      id: "b-pra",
      name: "Pranzo",
      icon: "🍽️",
      kcal: 370,
      items: ["Gallette di riso — 30g", "Petto di pollo — 250g", "Verdura — 300g"],
      alt: "Pollo → Merluzzo / Tonno 200g / Seitan 250g"
    }, {
      id: "b-spu",
      name: "Spuntino",
      icon: "🥜",
      kcal: 120,
      items: ["Mandorle — 20g"],
      alt: "Mandorle → Noci / Burro di arachidi"
    }, {
      id: "b-cen",
      name: "Cena",
      icon: "🌙",
      kcal: 370,
      items: ["Gallette di riso — 30g", "Petto di pollo — 250g", "Verdura — 300g"],
      alt: "Pollo → Tacchino / Merluzzo / Fiocchi latte 300g"
    }, {
      id: "b-int",
      name: "Integrazione",
      icon: "💊",
      kcal: 430,
      items: ["Olio EVO — 20g", "Creatina — 5g post-WO", "Maltodestrine — 20g pre-WO", "Whey — 20g post-WO"],
      alt: "A colazione: multivitaminico + omega 3"
    }]
  }
};
const TRAINING = [{
  id: 1,
  name: "Petto & Bicipiti",
  color: "#3B82F6",
  exercises: [{
    id: "1-0",
    name: "Cyclette",
    detail: "1×5 min",
    sets: 1,
    rest: 0,
    note: "Riscaldamento",
    alts: ["Tapis roulant 5 min", "Ellittica 5 min"]
  }, {
    id: "1-1",
    name: "Panca Piana Bilanciere",
    detail: "6×4/6",
    sets: 6,
    rest: 180,
    alts: ["Panca Piana Manubri", "Chest Press Machine", "Smith Machine piana"]
  }, {
    id: "1-2",
    name: "Spinte Manubri 30° Rest-Pause",
    detail: "2×30",
    sets: 2,
    rest: 90,
    note: "Carico 12-15RM — pausa max 10/15s",
    alts: ["Panca 30° Bilanciere", "Smith Machine inclinata"]
  }, {
    id: "1-3",
    name: "Croci ai Cavi Alti",
    detail: "4×10/12",
    sets: 4,
    rest: 75,
    alts: ["Croci Manubri panca piana", "Pec Deck Machine"]
  }, {
    id: "1-4",
    name: "Vertical Chest Press",
    detail: "3×esaurimento",
    sets: 3,
    rest: 60,
    note: "14/15 rip. prima serie",
    alts: ["Chest Press Machine", "Dips alle parallele"]
  }, {
    id: "1-5",
    name: "Alzate Laterali Seduto",
    detail: "4×10/12",
    sets: 4,
    rest: 90,
    alts: ["Alzate Laterali in Piedi", "Cavo laterale singolo"]
  }, {
    id: "1-6",
    name: "Lento Avanti Manubri",
    detail: "×8/10 (superset)",
    sets: 0,
    rest: 0,
    alts: ["Shoulder Press Machine", "Arnold Press"]
  }, {
    id: "1-7",
    name: "Curl Bilanciere Sagomato",
    detail: "4×8/10",
    sets: 4,
    rest: 75,
    alts: ["Curl Manubri alternati", "Curl al Cavo basso"]
  }, {
    id: "1-8",
    name: "Hammer Curl",
    detail: "3×10/12",
    sets: 3,
    rest: 60,
    alts: ["Hammer Curl al Cavo con corda", "Pinwheel Curl"]
  }, {
    id: "1-9",
    name: "Cardio",
    detail: "1×10-15 min",
    sets: 1,
    rest: 0,
    note: "110-130 bpm",
    alts: ["Tapis roulant", "Ellittica", "Cyclette"]
  }]
}, {
  id: 2,
  name: "Gambe",
  color: "#10B981",
  exercises: [{
    id: "2-0",
    name: "Cyclette",
    detail: "1×5 min",
    sets: 1,
    rest: 0,
    note: "Riscaldamento",
    alts: ["Tapis roulant 5 min"]
  }, {
    id: "2-1",
    name: "Leg Press",
    detail: "4×10/12",
    sets: 4,
    rest: 90,
    alts: ["Hack Squat Machine", "Goblet Squat pesante"]
  }, {
    id: "2-2",
    name: "Goblet Squat",
    detail: "4×10/12",
    sets: 4,
    rest: 75,
    alts: ["Smith Machine Squat", "Wall Sit 60s"]
  }, {
    id: "2-3",
    name: "Leg Extension",
    detail: "3×esaurimento",
    sets: 3,
    rest: 60,
    note: "⚠ Range 0-60° post ACL",
    alts: ["Step-up su gradino", "Terminal Knee Extension elastico"]
  }, {
    id: "2-4",
    name: "Leg Curl Seduto",
    detail: "3×10/12",
    sets: 3,
    rest: 75,
    alts: ["Leg Curl Sdraiato", "Curl con elastico"]
  }, {
    id: "2-5",
    name: "Calf alla Pressa",
    detail: "3×15/20",
    sets: 3,
    rest: 60,
    alts: ["Standing Calf Raise", "Calf Machine seduto"]
  }]
}, {
  id: 3,
  name: "Spalle & Tricipiti",
  color: "#8B5CF6",
  exercises: [{
    id: "3-0",
    name: "Cyclette",
    detail: "1×5 min",
    sets: 1,
    rest: 0,
    note: "Riscaldamento",
    alts: ["Tapis roulant 5 min"]
  }, {
    id: "3-1",
    name: "Military Press Bilanciere",
    detail: "5×6/8",
    sets: 5,
    rest: 120,
    alts: ["Shoulder Press Machine", "Arnold Press Manubri"]
  }, {
    id: "3-2",
    name: "Alzate Laterali Rest-Pause",
    detail: "2×40",
    sets: 2,
    rest: 90,
    note: "Carico 18-20RM",
    alts: ["Alzate Laterali Cavo Basso", "Macchina alzate laterali"]
  }, {
    id: "3-3",
    name: "Alzate Laterali Cavo Singolo",
    detail: "4×10/12",
    sets: 4,
    rest: 75,
    alts: ["Alzate Laterali Manubri in piedi"]
  }, {
    id: "3-4",
    name: "Croci Inverse Cavo Basso",
    detail: "×10/12 (superset)",
    sets: 0,
    rest: 0,
    alts: ["Peck Deck Reverse", "Rear Delt Fly Machine"]
  }, {
    id: "3-5",
    name: "Dips alle Parallele",
    detail: "4×6/8",
    sets: 4,
    rest: 90,
    alts: ["Dips Machine assistita", "Close Grip Bench Press"]
  }, {
    id: "3-6",
    name: "Piegamenti stance largo",
    detail: "4×10/15",
    sets: 4,
    rest: 75,
    alts: ["Push-up con manubri", "Diamond Push-up"]
  }, {
    id: "3-7",
    name: "French Press Bilanciere Sagomato",
    detail: "4×8/10",
    sets: 4,
    rest: 75,
    alts: ["Skull Crusher Manubri", "Overhead Extension al Cavo"]
  }, {
    id: "3-8",
    name: "Push Down al Cavo",
    detail: "3×10/12",
    sets: 3,
    rest: 60,
    alts: ["Tricep Machine", "Push Down con corda"]
  }, {
    id: "3-9",
    name: "Cardio",
    detail: "1×10-15 min",
    sets: 1,
    rest: 0,
    note: "110-130 bpm",
    alts: ["Tapis roulant", "Ellittica"]
  }]
}, {
  id: 4,
  name: "Schiena",
  color: "#F59E0B",
  exercises: [{
    id: "4-0",
    name: "Cyclette",
    detail: "1×5 min",
    sets: 1,
    rest: 0,
    note: "Riscaldamento",
    alts: ["Tapis roulant 5 min"]
  }, {
    id: "4-1",
    name: "Rematore Bilanciere Presa Prona",
    detail: "5×7/9",
    sets: 5,
    rest: 120,
    alts: ["Rematore Manubri un braccio", "Machine Row"]
  }, {
    id: "4-2",
    name: "Lat Machine Triangolo Rest-Pause",
    detail: "2×30",
    sets: 2,
    rest: 90,
    note: "Carico 12-15RM",
    alts: ["Lat Machine Presa Larga", "Assisted Pull-up"]
  }, {
    id: "4-3",
    name: "T-Bar",
    detail: "4×10/12",
    sets: 4,
    rest: 75,
    alts: ["Rematore Cavo Basso", "Seated Row Machine"]
  }, {
    id: "4-4",
    name: "Lat Machine Convergente",
    detail: "3×esaurimento",
    sets: 3,
    rest: 60,
    alts: ["Lat Machine normale", "Straight Arm Pulldown"]
  }, {
    id: "4-5",
    name: "Face Pull con Fune",
    detail: "3×12/15",
    sets: 3,
    rest: 60,
    alts: ["Rear Delt Fly Machine", "Alzate posteriori manubri"]
  }, {
    id: "4-6",
    name: "Hip Thrust Multipower",
    detail: "4×10/12",
    sets: 4,
    rest: 90,
    alts: ["Glute Bridge a terra", "Hip Thrust con elastico"]
  }, {
    id: "4-7",
    name: "Goblet Squat",
    detail: "×10/12 (superset)",
    sets: 0,
    rest: 0,
    alts: ["Leg Press leggera", "Wall Sit 45s"]
  }, {
    id: "4-8",
    name: "Calf in Piedi",
    detail: "3×15/20",
    sets: 3,
    rest: 60,
    alts: ["Calf alla Pressa", "Donkey Calf Raise"]
  }, {
    id: "4-9",
    name: "Crunch con Fune al Cavo",
    detail: "3×12/15",
    sets: 3,
    rest: 60,
    alts: ["Ab Machine", "Plank 3×45s"]
  }]
}];
const STORAGE_KEY = "gfit_v4";
const loadData = () => {
  try {
    const r = localStorage.getItem(STORAGE_KEY);
    const d = r ? JSON.parse(r) : {};
    return {
      weightLog: [],
      dayLogs: {},
      workoutHistory: [],
      goals: DEFAULT_GOALS,
      foodLog: [],
      ...d
    };
  } catch {
    return {
      weightLog: [],
      dayLogs: {},
      workoutHistory: [],
      goals: DEFAULT_GOALS,
      foodLog: []
    };
  }
};
const saveData = d => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
  } catch {}
};
function BarcodeScanner(_ref) {
  let {
    onDetect,
    onClose
  } = _ref;
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const animRef = useRef(null);
  const [hasCamera, setHasCamera] = useState(false);
  const [scannerError, setScannerError] = useState(null);
  const [manualCode, setManualCode] = useState("");
  const [scanning, setScanning] = useState(false);
  useEffect(() => {
    startCamera();
    return () => cleanup();
  }, []);
  const cleanup = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
  };
  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment",
          width: {
            ideal: 1280
          },
          height: {
            ideal: 720
          }
        }
      });
      streamRef.current = s;
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        await videoRef.current.play();
        setHasCamera(true);
        startDetection();
      }
    } catch (e) {
      setScannerError("Camera non disponibile. Inserisci il codice manualmente.");
    }
  };
  const startDetection = async () => {
    if (!('BarcodeDetector' in window)) {
      setScannerError("Aggiorna iOS alla versione 17+ per la scansione automatica. Puoi inserire il codice manualmente.");
      return;
    }
    setScanning(true);
    const detector = new BarcodeDetector({
      formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']
    });
    const scan = async () => {
      if (!videoRef.current || videoRef.current.readyState < 2) {
        animRef.current = requestAnimationFrame(scan);
        return;
      }
      try {
        const codes = await detector.detect(videoRef.current);
        if (codes.length > 0) {
          cleanup();
          onDetect(codes[0].rawValue);
          return;
        }
      } catch (e) {}
      animRef.current = requestAnimationFrame(scan);
    };
    animRef.current = requestAnimationFrame(scan);
  };
  const handleManual = () => {
    if (manualCode.trim()) {
      cleanup();
      onDetect(manualCode.trim());
    }
  };
  return React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "#000",
      zIndex: 400,
      display: "flex",
      flexDirection: "column"
    }
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "max(env(safe-area-inset-top),16px) 16px 12px",
      background: "#08080E"
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 16
    }
  }, "\uD83D\uDCF7 Scansiona barcode"), React.createElement("button", {
    onClick: () => {
      cleanup();
      onClose();
    },
    style: {
      background: "none",
      border: "none",
      color: G.red,
      fontSize: 22,
      cursor: "pointer",
      lineHeight: 1
    }
  }, "\u2715")), !scannerError && React.createElement("div", {
    style: {
      flex: 1,
      position: "relative",
      overflow: "hidden"
    }
  }, React.createElement("video", {
    ref: videoRef,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    },
    playsInline: true,
    muted: true,
    autoPlay: true
  }), React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none"
    }
  }, React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.5)"
    }
  }), React.createElement("div", {
    style: {
      position: "relative",
      width: 280,
      height: 170,
      border: "2px solid ".concat(G.amber),
      borderRadius: 14,
      zIndex: 1,
      boxShadow: "0 0 0 9999px rgba(0,0,0,0.55)"
    }
  }, [[0, 0, "top", "left"], [0, 1, "top", "right"], [1, 0, "bottom", "left"], [1, 1, "bottom", "right"]].map((_ref2, i) => {
    let [r, c, v, h] = _ref2;
    return React.createElement("div", {
      key: i,
      style: {
        position: "absolute",
        [v]: "-2px",
        [h]: "-2px",
        width: 24,
        height: 24,
        ["border".concat(v.charAt(0).toUpperCase() + v.slice(1))]: "4px solid ".concat(G.amber),
        ["border".concat(h.charAt(0).toUpperCase() + h.slice(1))]: "4px solid ".concat(G.amber),
        borderRadius: h === "left" && v === "top" ? "4px 0 0 0" : h === "right" && v === "top" ? "0 4px 0 0" : h === "left" ? "0 0 0 4px" : "0 0 4px 0"
      }
    });
  }), scanning && React.createElement("div", {
    style: {
      position: "absolute",
      top: "50%",
      left: 8,
      right: 8,
      height: 2,
      background: G.amber,
      opacity: 0.7,
      animation: "scan 1.5s ease-in-out infinite"
    }
  }))), React.createElement("p", {
    style: {
      position: "absolute",
      bottom: 16,
      left: 0,
      right: 0,
      textAlign: "center",
      color: G.amber,
      fontSize: 13,
      fontWeight: 500
    }
  }, "Inquadra il barcode del prodotto")), scannerError && React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      textAlign: "center",
      fontSize: 14
    }
  }, scannerError)), React.createElement("div", {
    style: {
      padding: "14px 16px",
      background: "#0C0C14",
      borderTop: "1px solid ".concat(G.border),
      paddingBottom: "max(env(safe-area-inset-bottom),14px)"
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 8
    }
  }, "Inserisci codice manualmente:"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, React.createElement("input", {
    className: "inp",
    value: manualCode,
    onChange: e => setManualCode(e.target.value),
    onKeyDown: e => e.key === "Enter" && handleManual(),
    placeholder: "Es. 8076809513388",
    type: "tel",
    style: {
      flex: 1
    }
  }), React.createElement("button", {
    className: "btn-a",
    onClick: handleManual
  }, "Cerca"))), React.createElement("style", null, "@keyframes scan{0%,100%{top:10%}50%{top:80%}}"));
}
function FoodAddModal(_ref3) {
  let {
    initialFood,
    initialMeal,
    onAdd,
    onClose
  } = _ref3;
  const [mode, setMode] = useState(initialFood ? "confirm" : "search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(initialFood || null);
  const [qty, setQty] = useState("100");
  const [mealType, setMealType] = useState(initialMeal || "Pranzo");
  const [manual, setManual] = useState({
    name: "",
    kcal: "",
    p: "",
    c: "",
    f: ""
  });
  const [netError, setNetError] = useState(false);
  const debounceRef = useRef(null);
  const [searchStatus, setSearchStatus] = useState("idle");
  const searchLocal = q => {
    const ql = q.toLowerCase();
    return LOCAL_FOODS.filter(f => f.name.toLowerCase().includes(ql));
  };
  const searchOFF = async q => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    const urls = ["https://it.openfoodfacts.org/cgi/search.pl?search_terms=".concat(encodeURIComponent(q), "&search_simple=1&action=process&json=1&page_size=25&fields=product_name,product_name_it,brands,nutriments,code"), "https://world.openfoodfacts.org/cgi/search.pl?search_terms=".concat(encodeURIComponent(q), "&search_simple=1&action=process&json=1&page_size=25&fields=product_name,product_name_it,brands,nutriments,code")];
    let lastErr = null;
    for (const url of urls) {
      try {
        const r = await fetch(url, {
          signal: controller.signal
        });
        if (!r.ok) {
          lastErr = new Error("HTTP " + r.status);
          continue;
        }
        const data = await r.json();
        const products = data.products || [];
        if (products.length === 0) continue;
        clearTimeout(timeoutId);
        const mapped = products.filter(p => p.nutriments && (p.nutriments['energy-kcal_100g'] > 0 || p.nutriments['energy-kcal'] > 0)).map(p => {
          const brand = p.brands ? p.brands.split(',')[0].trim() : "";
          const baseName = (p.product_name_it || p.product_name || "Prodotto").trim();
          const fullName = brand && !baseName.toLowerCase().includes(brand.toLowerCase()) ? "".concat(baseName, " (").concat(brand, ")") : baseName;
          return {
            id: p.code || "off-" + Math.random(),
            name: fullName.replace(/\s+/g, " ").slice(0, 60),
            kcal100: Math.round(p.nutriments['energy-kcal_100g'] || p.nutriments['energy-kcal'] || 0),
            p100: round1(p.nutriments['proteins_100g'] || 0),
            c100: round1(p.nutriments['carbohydrates_100g'] || 0),
            f100: round1(p.nutriments['fat_100g'] || 0),
            source: "off"
          };
        }).filter(p => p.kcal100 > 0 && p.name.length > 1);
        if (mapped.length > 0) return mapped;
      } catch (e) {
        lastErr = e;
        continue;
      }
    }
    clearTimeout(timeoutId);
    if (lastErr) throw lastErr;
    return [];
  };
  const doSearch = async q => {
    const trimmed = q.trim();
    if (!trimmed || trimmed.length < 2) return;
    setSearchStatus("searching");
    setNetError(false);
    const local = searchLocal(trimmed);
    setResults(local);
    try {
      const off = await searchOFF(trimmed);
      const localIds = new Set(local.map(r => r.id));
      const merged = [...local, ...off.filter(r => !localIds.has(r.id))];
      setResults(merged);
      setSearchStatus("done");
    } catch (e) {
      setNetError(true);
      setSearchStatus(local.length > 0 ? "done" : "error");
    }
  };
  const handleSearch = () => doSearch(query);
  const handleQueryChange = val => {
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.trim().length >= 2) {
      debounceRef.current = setTimeout(() => doSearch(val), 700);
    } else {
      setResults([]);
      setSearchStatus("idle");
      setNetError(false);
    }
  };
  const handleSelect = food => {
    setSelected(food);
    setMode("confirm");
  };
  const calc = (food, q) => {
    const f = parseFloat(q) / 100;
    return {
      kcal: Math.round((food.kcal100 || 0) * f),
      p: round1((food.p100 || 0) * f),
      c: round1((food.c100 || 0) * f),
      fat: round1((food.f100 || 0) * f)
    };
  };
  const handleAdd = () => {
    let entry;
    if (mode === "manual") {
      if (!manual.name || !manual.kcal) return;
      entry = {
        id: Date.now() + "",
        date: TODAY,
        mealType,
        foodName: manual.name,
        quantity: parseFloat(qty) || 100,
        kcal: parseFloat(manual.kcal) || 0,
        protein: parseFloat(manual.p) || 0,
        carbs: parseFloat(manual.c) || 0,
        fat: parseFloat(manual.f) || 0,
        source: "manual"
      };
    } else {
      if (!selected) return;
      const n = calc(selected, qty);
      entry = {
        id: Date.now() + "",
        date: TODAY,
        mealType,
        foodName: selected.name,
        quantity: parseFloat(qty) || 100,
        kcal: n.kcal,
        protein: n.p,
        carbs: n.c,
        fat: n.fat,
        source: selected.source || "local"
      };
    }
    onAdd(entry);
    onClose();
  };
  return React.createElement("div", {
    className: "modal-bg",
    style: {
      alignItems: "flex-end"
    }
  }, React.createElement("div", {
    style: {
      background: "#16161F",
      borderRadius: "20px 20px 0 0",
      padding: "20px 20px",
      width: "100%",
      maxWidth: 430,
      border: "1px solid ".concat(G.border),
      borderBottom: "none",
      maxHeight: "85vh",
      display: "flex",
      flexDirection: "column",
      paddingBottom: "max(env(safe-area-inset-bottom),20px)"
    }
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 16
    }
  }, mode === "search" ? "🔍 Cerca alimento" : mode === "confirm" ? "📋 Aggiungi porzione" : "✏️ Inserimento manuale"), React.createElement("button", {
    onClick: onClose,
    style: {
      background: "none",
      border: "none",
      color: G.muted,
      fontSize: 20,
      cursor: "pointer"
    }
  }, "\u2715")), mode === "search" && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 8
    }
  }, React.createElement("div", {
    style: {
      flex: 1,
      position: "relative"
    }
  }, React.createElement("input", {
    className: "inp",
    value: query,
    onChange: e => handleQueryChange(e.target.value),
    onKeyDown: e => e.key === "Enter" && handleSearch(),
    placeholder: "Es. nutella, pollo, riso basmati...",
    autoFocus: true
  }), searchStatus === "searching" && React.createElement("span", {
    style: {
      position: "absolute",
      right: 12,
      top: "50%",
      transform: "translateY(-50%)",
      fontSize: 14
    }
  }, "\u23F3")), React.createElement("button", {
    className: "btn-a",
    onClick: handleSearch,
    style: {
      whiteSpace: "nowrap",
      padding: "10px 16px"
    }
  }, "Cerca")), query.trim().length > 0 && query.trim().length < 2 && React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 8
    }
  }, "Scrivi almeno 2 caratteri\u2026"), netError && React.createElement("p", {
    style: {
      color: G.amber,
      fontSize: 12,
      marginBottom: 8
    }
  }, "\u26A0 Ricerca online non disponibile \u2014 risultati solo DB locale"), searchStatus === "error" && !netError && React.createElement("p", {
    style: {
      color: G.red,
      fontSize: 12,
      marginBottom: 8
    }
  }, "Errore di rete. Controlla la connessione o inserisci manualmente."), React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto"
    }
  }, !query && React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.07em",
      marginBottom: 8
    }
  }, "\u26A1 Alimenti frequenti"), LOCAL_FOODS.slice(0, 15).map(f => React.createElement("div", {
    key: f.id,
    onClick: () => handleSelect(f),
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      borderBottom: "1px solid ".concat(G.border),
      cursor: "pointer"
    }
  }, React.createElement("p", {
    style: {
      fontSize: 14
    }
  }, f.name), React.createElement("span", {
    style: {
      color: G.muted,
      fontSize: 12
    }
  }, f.kcal100, " kcal/100g")))), results.length > 0 && React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.07em",
      marginBottom: 8
    }
  }, results.length, " risultati ", searchStatus === "searching" ? "(ricerca in corso…)" : ""), results.map((f, i) => React.createElement("div", {
    key: i,
    onClick: () => handleSelect(f),
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      borderBottom: "1px solid ".concat(G.border),
      cursor: "pointer"
    }
  }, React.createElement("div", {
    style: {
      flex: 1,
      marginRight: 8
    }
  }, React.createElement("p", {
    style: {
      fontSize: 13,
      fontWeight: 500
    }
  }, f.name), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      marginTop: 2
    }
  }, "P:", f.p100, "g \xB7 C:", f.c100, "g \xB7 G:", f.f100, "g per 100g")), React.createElement("span", {
    style: {
      color: G.amber,
      fontSize: 13,
      fontWeight: 600,
      whiteSpace: "nowrap"
    }
  }, f.kcal100, " kcal")))), query.trim().length >= 2 && searchStatus === "done" && results.length === 0 && React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "20px 0"
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      marginBottom: 12
    }
  }, "Nessun risultato per \"", query, "\""), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 12
    }
  }, "Prova con un termine pi\xF9 semplice (es. \"nutella\" invece di \"nutella be ready\")"), React.createElement("button", {
    onClick: () => setMode("manual"),
    style: {
      background: G.amberDim,
      border: "1px solid ".concat(G.amber, "30"),
      borderRadius: 8,
      color: G.amber,
      padding: "8px 16px",
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontSize: 13,
      fontWeight: 600
    }
  }, "\u270F\uFE0F Inserisci manualmente"))), React.createElement("button", {
    onClick: () => setMode("manual"),
    style: {
      background: "none",
      border: "none",
      color: G.muted,
      cursor: "pointer",
      fontSize: 12,
      fontFamily: "'DM Sans',system-ui",
      marginTop: 10,
      textDecoration: "underline",
      textAlign: "left",
      padding: 0
    }
  }, "Non trovi l'alimento? Inserimento manuale \u2192")), mode === "confirm" && selected && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      background: "#0C0C14",
      borderRadius: 12,
      padding: "12px 14px",
      marginBottom: 14
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 14,
      marginBottom: 4
    }
  }, selected.name), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12
    }
  }, "Per 100g: ", selected.kcal100, " kcal \xB7 P:", selected.p100, "g \xB7 C:", selected.c100, "g \xB7 G:", selected.f100, "g")), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Pasto"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 14,
      flexWrap: "wrap"
    }
  }, MEAL_TYPES.map(m => React.createElement("button", {
    key: m,
    onClick: () => setMealType(m),
    style: {
      padding: "6px 12px",
      borderRadius: 8,
      border: "1px solid ".concat(mealType === m ? G.amber : G.border),
      background: mealType === m ? G.amberDim : "transparent",
      color: mealType === m ? G.amber : G.muted,
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontSize: 12,
      fontWeight: 500
    }
  }, m))), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Quantit\xE0 (grammi)"), React.createElement("input", {
    className: "inp",
    type: "number",
    value: qty,
    onChange: e => setQty(e.target.value),
    style: {
      marginBottom: 14
    }
  }), qty && React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1fr",
      gap: 8,
      marginBottom: 16
    }
  }, [{
    l: "Kcal",
    v: calc(selected, qty).kcal,
    c: G.amber
  }, {
    l: "Prot.",
    v: calc(selected, qty).p + "g",
    c: G.blue
  }, {
    l: "Carb.",
    v: calc(selected, qty).c + "g",
    c: G.green
  }, {
    l: "Grassi",
    v: calc(selected, qty).fat + "g",
    c: G.red
  }].map(s => React.createElement("div", {
    key: s.l,
    style: {
      background: "#0C0C14",
      borderRadius: 10,
      padding: "8px",
      textAlign: "center"
    }
  }, React.createElement("p", {
    style: {
      color: s.c,
      fontWeight: 700,
      fontSize: 15
    }
  }, s.v), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2
    }
  }, s.l)))), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setMode("search")
  }, "\u2190 Indietro"), React.createElement("button", {
    className: "btn-a",
    style: {
      flex: 2
    },
    onClick: handleAdd
  }, "Aggiungi al diario"))), mode === "manual" && React.createElement("div", {
    style: {
      overflowY: "auto",
      flex: 1
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Nome alimento"), React.createElement("input", {
    className: "inp",
    value: manual.name,
    onChange: e => setManual(p => ({
      ...p,
      name: e.target.value
    })),
    placeholder: "Es. Pollo al forno",
    style: {
      marginBottom: 12
    }
  }), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 6
    }
  }, "Pasto"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 12,
      flexWrap: "wrap"
    }
  }, MEAL_TYPES.map(m => React.createElement("button", {
    key: m,
    onClick: () => setMealType(m),
    style: {
      padding: "6px 12px",
      borderRadius: 8,
      border: "1px solid ".concat(mealType === m ? G.amber : G.border),
      background: mealType === m ? G.amberDim : "transparent",
      color: mealType === m ? G.amber : G.muted,
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontSize: 12
    }
  }, m))), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10,
      marginBottom: 14
    }
  }, [{
    l: "Quantità (g)",
    k: "qty",
    v: qty,
    set: setQty
  }, {
    l: "Kcal totali",
    k: "kcal",
    v: manual.kcal,
    set: v => setManual(p => ({
      ...p,
      kcal: v
    }))
  }, {
    l: "Proteine (g)",
    k: "p",
    v: manual.p,
    set: v => setManual(p => ({
      ...p,
      p: v
    }))
  }, {
    l: "Carboidrati (g)",
    k: "c",
    v: manual.c,
    set: v => setManual(p => ({
      ...p,
      c: v
    }))
  }, {
    l: "Grassi (g)",
    k: "f",
    v: manual.f,
    set: v => setManual(p => ({
      ...p,
      f: v
    }))
  }].map(f => React.createElement("div", {
    key: f.k
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 4
    }
  }, f.l), React.createElement("input", {
    className: "inp",
    type: "number",
    value: f.v,
    onChange: e => f.set(e.target.value),
    placeholder: "0"
  })))), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setMode("search")
  }, "\u2190 Indietro"), React.createElement("button", {
    className: "btn-a",
    style: {
      flex: 2
    },
    onClick: handleAdd
  }, "Aggiungi")))));
}
function DiarioTab(_ref4) {
  let {
    foodLog,
    addFood,
    removeFood,
    diet,
    dayType,
    setDayType,
    completedMeals,
    toggleMeal,
    expandedMeal,
    setExpandedMeal,
    kcalDone
  } = _ref4;
  const [subTab, setSubTab] = useState("diario");
  const [showAdd, setShowAdd] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [lookingUp, setLookingUp] = useState(false);
  const todayLog = foodLog.filter(e => e.date === TODAY);
  const totals = todayLog.reduce((s, e) => ({
    kcal: s.kcal + e.kcal,
    p: s.p + e.protein,
    c: s.c + e.carbs,
    f: s.f + e.fat
  }), {
    kcal: 0,
    p: 0,
    c: 0,
    f: 0
  });
  const handleBarcode = async code => {
    setShowScanner(false);
    setLookingUp(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    const urls = ["https://world.openfoodfacts.org/api/v0/product/".concat(code, ".json"), "https://it.openfoodfacts.org/api/v0/product/".concat(code, ".json")];
    let found = false;
    for (const url of urls) {
      try {
        const r = await fetch(url, {
          signal: controller.signal
        });
        if (!r.ok) continue;
        const data = await r.json();
        if (data.status === 1 && data.product) {
          var _p$nutriments, _p$nutriments2, _p$nutriments3, _p$nutriments4, _p$nutriments5;
          const p = data.product;
          const brand = p.brands ? p.brands.split(',')[0].trim() : "";
          const baseName = (p.product_name_it || p.product_name || "Prodotto").trim();
          const fullName = brand && !baseName.toLowerCase().includes(brand.toLowerCase()) ? "".concat(baseName, " (").concat(brand, ")") : baseName;
          const food = {
            id: code,
            name: fullName.slice(0, 60),
            kcal100: Math.round(((_p$nutriments = p.nutriments) === null || _p$nutriments === void 0 ? void 0 : _p$nutriments['energy-kcal_100g']) || ((_p$nutriments2 = p.nutriments) === null || _p$nutriments2 === void 0 ? void 0 : _p$nutriments2['energy-kcal']) || 0),
            p100: round1(((_p$nutriments3 = p.nutriments) === null || _p$nutriments3 === void 0 ? void 0 : _p$nutriments3['proteins_100g']) || 0),
            c100: round1(((_p$nutriments4 = p.nutriments) === null || _p$nutriments4 === void 0 ? void 0 : _p$nutriments4['carbohydrates_100g']) || 0),
            f100: round1(((_p$nutriments5 = p.nutriments) === null || _p$nutriments5 === void 0 ? void 0 : _p$nutriments5['fat_100g']) || 0),
            source: "barcode"
          };
          setScanResult(food);
          setShowAdd(true);
          found = true;
          break;
        }
      } catch (e) {
        continue;
      }
    }
    clearTimeout(timeoutId);
    if (!found) alert("Prodotto non trovato. Inseriscilo manualmente.");
    setLookingUp(false);
  };
  const byMeal = MEAL_TYPES.reduce((acc, m) => {
    acc[m] = todayLog.filter(e => e.mealType === m);
    return acc;
  }, {});
  const kcalTarget = diet.kcal;
  const kcalLeft = kcalTarget - totals.kcal;
  const pct = Math.min(100, totals.kcal / kcalTarget * 100);
  return React.createElement("div", null, showScanner && React.createElement(BarcodeScanner, {
    onDetect: handleBarcode,
    onClose: () => setShowScanner(false)
  }), showAdd && React.createElement(FoodAddModal, {
    initialFood: scanResult,
    onAdd: addFood,
    onClose: () => {
      setShowAdd(false);
      setScanResult(null);
    }
  }), React.createElement("div", {
    style: {
      display: "flex",
      background: G.surface,
      borderRadius: 12,
      border: "1px solid ".concat(G.border),
      padding: 4,
      marginBottom: 12,
      gap: 4
    }
  }, React.createElement("button", {
    className: "seg",
    onClick: () => setSubTab("diario"),
    style: {
      background: subTab === "diario" ? G.amber : "transparent",
      color: subTab === "diario" ? "#08080E" : G.muted
    }
  }, "\uD83D\uDCD4 Diario"), React.createElement("button", {
    className: "seg",
    onClick: () => setSubTab("piano"),
    style: {
      background: subTab === "piano" ? G.blue : "transparent",
      color: subTab === "piano" ? "#fff" : G.muted
    }
  }, "\uD83D\uDCCB Piano G", dayType)), subTab === "diario" && React.createElement(React.Fragment, null, lookingUp && React.createElement("div", {
    style: {
      background: "#111118",
      borderRadius: 12,
      padding: "12px",
      textAlign: "center",
      marginBottom: 12
    }
  }, React.createElement("p", {
    style: {
      color: G.amber,
      fontSize: 14
    }
  }, "\uD83D\uDD0D Ricerca prodotto in corso\u2026")), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 10
    }
  }, React.createElement("div", null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Calorie registrate"), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4,
      marginTop: 2
    }
  }, React.createElement("span", {
    className: "num",
    style: {
      fontSize: 46,
      color: G.amber,
      lineHeight: 1
    }
  }, totals.kcal), React.createElement("span", {
    style: {
      color: "#333",
      fontSize: 16
    }
  }, "/ ", kcalTarget)), React.createElement("p", {
    style: {
      fontSize: 13,
      marginTop: 3,
      color: kcalLeft >= 0 ? G.green : G.red
    }
  }, kcalLeft >= 0 ? "".concat(kcalLeft, " kcal rimanenti") : "".concat(Math.abs(kcalLeft), " in eccesso"))), React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, React.createElement("span", {
    className: "tag",
    style: {
      background: dayType === "A" ? "#FBBF2415" : "#3B82F618",
      color: dayType === "A" ? G.amber : G.blue
    }
  }, "Piano G", dayType))), React.createElement("div", {
    className: "pbar",
    style: {
      height: 6,
      marginBottom: 12
    }
  }, React.createElement("div", {
    style: {
      background: "linear-gradient(90deg,#F59E0B,#FBBF24)",
      width: "".concat(pct, "%"),
      height: "100%",
      borderRadius: 99,
      transition: "width .3s"
    }
  })), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8
    }
  }, [{
    l: "Proteine",
    v: round1(totals.p),
    t: diet.macros.p,
    c: G.blue
  }, {
    l: "Carboidrati",
    v: round1(totals.c),
    t: diet.macros.c,
    c: G.amber
  }, {
    l: "Grassi",
    v: round1(totals.f),
    t: diet.macros.f,
    c: G.red
  }].map(m => React.createElement("div", {
    key: m.l,
    style: {
      background: "#0C0C14",
      borderRadius: 10,
      padding: "8px",
      textAlign: "center"
    }
  }, React.createElement("p", {
    style: {
      color: m.c,
      fontWeight: 700,
      fontSize: 15
    }
  }, m.v, React.createElement("span", {
    style: {
      fontSize: 11,
      color: G.muted
    }
  }, "/", m.t, "g")), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2
    }
  }, m.l), React.createElement("div", {
    className: "pbar",
    style: {
      height: 3,
      marginTop: 4
    }
  }, React.createElement("div", {
    style: {
      background: m.c,
      width: "".concat(Math.min(100, m.v / m.t * 100), "%"),
      height: "100%",
      borderRadius: 99
    }
  })))))), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      marginBottom: 12
    }
  }, React.createElement("button", {
    onClick: () => {
      setScanResult(null);
      setShowAdd(true);
    },
    style: {
      background: "#10B98118",
      border: "1px solid ".concat(G.green, "30"),
      borderRadius: 12,
      color: G.green,
      padding: "11px 6px",
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1.3,
      textAlign: "center"
    }
  }, "\uD83D\uDD0D Cerca", React.createElement("br", null), "per nome"), React.createElement("button", {
    onClick: () => setShowScanner(true),
    style: {
      background: "#3B82F618",
      border: "1px solid ".concat(G.blue, "30"),
      borderRadius: 12,
      color: G.blue,
      padding: "11px 6px",
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1.3,
      textAlign: "center"
    }
  }, "\uD83D\uDCF7 Scansiona", React.createElement("br", null), "barcode"), React.createElement("button", {
    onClick: () => {
      setScanResult(null);
      setShowAdd(true);
    },
    style: {
      background: "#8B5CF618",
      border: "1px solid ".concat(G.purple, "30"),
      borderRadius: 12,
      color: G.purple,
      padding: "11px 6px",
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1.3,
      textAlign: "center"
    },
    onClickCapture: e => {
      e.stopPropagation();
      setScanResult(null);
      setShowAdd(true);
      setTimeout(() => {
        const btns = document.querySelectorAll('button');
        btns.forEach(b => {
          if (b.textContent.includes('manuale')) b.click();
        });
      }, 100);
    }
  }, "\u270F\uFE0F Inserisci", React.createElement("br", null), "manuale")), MEAL_TYPES.map(meal => {
    const entries = byMeal[meal] || [];
    if (entries.length === 0) return null;
    const mTot = entries.reduce((s, e) => ({
      kcal: s.kcal + e.kcal,
      p: s.p + e.protein
    }), {
      kcal: 0,
      p: 0
    });
    return React.createElement("div", {
      key: meal,
      className: "card"
    }, React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10
      }
    }, React.createElement("p", {
      style: {
        fontWeight: 600,
        fontSize: 14
      }
    }, meal), React.createElement("span", {
      style: {
        color: G.amber,
        fontSize: 13,
        fontWeight: 600
      }
    }, mTot.kcal, " kcal")), entries.map((entry, i) => React.createElement("div", {
      key: entry.id,
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: i < entries.length - 1 ? "1px solid ".concat(G.border) : "none"
      }
    }, React.createElement("div", {
      style: {
        flex: 1
      }
    }, React.createElement("p", {
      style: {
        fontSize: 13,
        fontWeight: 500
      }
    }, entry.foodName), React.createElement("p", {
      style: {
        color: G.muted,
        fontSize: 11,
        marginTop: 1
      }
    }, entry.quantity, "g \xB7 P:", entry.protein, "g \xB7 C:", entry.carbs, "g \xB7 G:", entry.fat, "g")), React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, React.createElement("span", {
      style: {
        color: G.text,
        fontSize: 13,
        fontWeight: 600
      }
    }, entry.kcal), React.createElement("button", {
      onClick: () => removeFood(entry.id),
      style: {
        background: "none",
        border: "none",
        color: G.muted,
        cursor: "pointer",
        fontSize: 16,
        lineHeight: 1,
        padding: "2px 4px"
      }
    }, "\u2715")))));
  }), todayLog.length === 0 && React.createElement("div", {
    className: "card",
    style: {
      textAlign: "center",
      padding: 32
    }
  }, React.createElement("p", {
    style: {
      fontSize: 32,
      marginBottom: 8
    }
  }, "\uD83C\uDF7D\uFE0F"), React.createElement("p", {
    style: {
      color: G.muted
    }
  }, "Nessun alimento registrato oggi"), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginTop: 4
    }
  }, "Aggiungi il primo pasto o scansiona un barcode"))), subTab === "piano" && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      display: "flex",
      background: G.surface,
      borderRadius: 12,
      border: "1px solid ".concat(G.border),
      padding: 4,
      marginBottom: 10,
      gap: 4
    }
  }, ["A", "B"].map(t => React.createElement("button", {
    key: t,
    className: "seg",
    onClick: () => setDayType(t),
    style: {
      background: dayType === t ? t === "A" ? G.amber : G.blue : "transparent",
      color: dayType === t ? "#08080E" : G.muted
    }
  }, "G", t, " \u2014 ", DIET[t].label, " \xB7 ", DIET[t].kcal, " kcal"))), diet.meals.map(meal => {
    const done = completedMeals.includes(meal.id),
      open = expandedMeal === meal.id;
    return React.createElement("div", {
      key: meal.id,
      className: "card",
      style: {
        border: "1px solid ".concat(done ? G.amber + "30" : G.border)
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, React.createElement("button", {
      className: "chk".concat(done ? " on" : ""),
      onClick: () => toggleMeal(meal.id)
    }, done && React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "#08080E",
      width: "14",
      height: "14"
    }, React.createElement("path", {
      d: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
    }))), React.createElement("div", {
      style: {
        flex: 1
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between"
      }
    }, React.createElement("p", {
      style: {
        fontWeight: 600,
        fontSize: 14,
        opacity: done ? .6 : 1
      }
    }, meal.icon, " ", meal.name), React.createElement("span", {
      style: {
        color: G.amber,
        fontSize: 13,
        fontWeight: 600
      }
    }, meal.kcal, " kcal")), meal.items.map((item, i) => React.createElement("p", {
      key: i,
      style: {
        color: G.muted,
        fontSize: 12,
        lineHeight: 1.6
      }
    }, "\xB7 ", item)))), React.createElement("button", {
      onClick: () => setExpandedMeal(open ? null : meal.id),
      style: {
        background: "none",
        border: "none",
        color: open ? G.amber : G.muted,
        cursor: "pointer",
        fontSize: 12,
        marginTop: 8,
        display: "flex",
        alignItems: "center",
        gap: 4,
        fontFamily: "'DM Sans',system-ui",
        padding: 0
      }
    }, React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      width: "14",
      height: "14"
    }, React.createElement("path", {
      d: open ? "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z" : "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"
    })), open ? "Chiudi" : "Alternative"), open && React.createElement("div", {
      style: {
        marginTop: 8,
        background: "#0E0E18",
        borderRadius: 10,
        padding: "10px 12px",
        border: "1px solid ".concat(G.border)
      }
    }, meal.alt.split("\n").map((l, i) => React.createElement("p", {
      key: i,
      style: {
        color: "#8888AA",
        fontSize: 12,
        lineHeight: 1.8
      }
    }, l))));
  })));
}
function HomeTab(_ref5) {
  let {
    diet,
    dayType,
    foodTotals,
    mealsDone,
    activeTraining,
    latestWeight,
    weightPct,
    goals,
    exDone,
    workoutHistory
  } = _ref5;
  const kcalTarget = diet.kcal;
  const kcalLogged = foodTotals.kcal;
  const kcalLeft = kcalTarget - kcalLogged;
  const pct = Math.min(100, kcalLogged / kcalTarget * 100);
  const dl = Math.max(0, daysUntil(goals.targetDate));
  const trackedEx = activeTraining ? activeTraining.exercises.filter(e => e.sets > 0).length : 0;
  const lastWo = workoutHistory[workoutHistory.length - 1];
  return React.createElement("div", null, React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, React.createElement("div", null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Calorie oggi"), React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4,
      marginTop: 2
    }
  }, React.createElement("span", {
    className: "num",
    style: {
      fontSize: 48,
      color: G.amber,
      lineHeight: 1
    }
  }, kcalLogged), React.createElement("span", {
    style: {
      color: "#333",
      fontSize: 16
    }
  }, "/ ", kcalTarget)), React.createElement("p", {
    style: {
      fontSize: 13,
      marginTop: 3,
      color: kcalLeft >= 0 ? G.green : G.red
    }
  }, kcalLeft >= 0 ? "".concat(kcalLeft, " kcal rimanenti") : "".concat(Math.abs(kcalLeft), " in eccesso"))), React.createElement("span", {
    className: "tag",
    style: {
      background: dayType === "A" ? "#FBBF2415" : "#3B82F618",
      color: dayType === "A" ? G.amber : G.blue
    }
  }, "G", dayType)), React.createElement("div", {
    className: "pbar",
    style: {
      height: 6,
      marginTop: 12
    }
  }, React.createElement("div", {
    style: {
      background: "linear-gradient(90deg,#F59E0B,#FBBF24)",
      width: "".concat(pct, "%"),
      height: "100%",
      borderRadius: 99,
      transition: "width .4s"
    }
  }))), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      marginBottom: 10
    }
  }, [{
    l: "Proteine",
    v: round1(foodTotals.p),
    t: diet.macros.p,
    c: G.blue
  }, {
    l: "Carboidrati",
    v: round1(foodTotals.c),
    t: diet.macros.c,
    c: G.amber
  }, {
    l: "Grassi",
    v: round1(foodTotals.f),
    t: diet.macros.f,
    c: G.red
  }].map(m => React.createElement("div", {
    key: m.l,
    className: "card",
    style: {
      padding: "12px 8px",
      textAlign: "center",
      margin: 0
    }
  }, React.createElement("p", {
    className: "num",
    style: {
      fontSize: 22,
      color: m.c
    }
  }, m.v, React.createElement("span", {
    style: {
      fontSize: 11,
      color: G.muted
    }
  }, "g")), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 1
    }
  }, m.l), React.createElement("div", {
    className: "pbar",
    style: {
      height: 3,
      marginTop: 5
    }
  }, React.createElement("div", {
    style: {
      background: m.c,
      width: "".concat(Math.min(100, m.t ? m.v / m.t * 100 : 0), "%"),
      height: "100%",
      borderRadius: 99
    }
  }))))), React.createElement("div", {
    className: "card"
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 8
    }
  }, "Allenamento oggi"), activeTraining ? React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, React.createElement("div", null, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 14
    }
  }, "G", activeTraining.id, " \u2014 ", activeTraining.name), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginTop: 3
    }
  }, exDone, "/", trackedEx, " esercizi")), React.createElement("div", {
    style: {
      position: "relative",
      width: 46,
      height: 46
    }
  }, React.createElement("svg", {
    viewBox: "0 0 36 36",
    style: {
      width: 46,
      height: 46,
      transform: "rotate(-90deg)"
    }
  }, React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    stroke: G.border,
    strokeWidth: "3"
  }), React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    stroke: activeTraining.color,
    strokeWidth: "3",
    strokeDasharray: "".concat(trackedEx > 0 ? exDone / trackedEx * 94 : 0, " 94"),
    strokeLinecap: "round"
  })), React.createElement("span", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 10,
      fontWeight: 600
    }
  }, trackedEx > 0 ? Math.round(exDone / trackedEx * 100) : 0, "%"))) : React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 13
    }
  }, "Nessun allenamento \u2014 vai su Gym \uD83D\uDCAA")), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      marginBottom: 10
    }
  }, React.createElement("div", {
    className: "card",
    style: {
      margin: 0,
      textAlign: "center",
      padding: "12px 6px"
    }
  }, React.createElement("p", {
    className: "num",
    style: {
      fontSize: 26
    }
  }, latestWeight, React.createElement("span", {
    style: {
      fontSize: 11
    }
  }, "kg")), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2
    }
  }, "Peso attuale")), React.createElement("div", {
    className: "card",
    style: {
      margin: 0,
      textAlign: "center",
      padding: "12px 6px"
    }
  }, React.createElement("p", {
    className: "num",
    style: {
      fontSize: 26,
      color: G.amber
    }
  }, dl, React.createElement("span", {
    style: {
      fontSize: 11
    }
  }, "gg")), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2
    }
  }, "Al target")), React.createElement("div", {
    className: "card",
    style: {
      margin: 0,
      textAlign: "center",
      padding: "12px 6px"
    }
  }, React.createElement("p", {
    className: "num",
    style: {
      fontSize: 26,
      color: G.green
    }
  }, workoutHistory.length), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2
    }
  }, "Sessioni"))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Progressione peso"), React.createElement("p", {
    style: {
      color: G.amber,
      fontSize: 12,
      fontWeight: 600
    }
  }, "\u2212", (goals.startWeight - latestWeight).toFixed(1), " kg")), React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      color: G.muted,
      marginBottom: 4
    }
  }, React.createElement("span", null, goals.startWeight, " kg"), React.createElement("span", null, goals.targetWeight, " kg")), React.createElement("div", {
    className: "pbar",
    style: {
      height: 8
    }
  }, React.createElement("div", {
    style: {
      background: "linear-gradient(90deg,#10B981,#FBBF24)",
      width: "".concat(weightPct, "%"),
      height: "100%",
      borderRadius: 99
    }
  })), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textAlign: "center",
      marginTop: 5
    }
  }, (latestWeight - goals.targetWeight).toFixed(1), " kg al target \xB7 ", weightPct.toFixed(0), "%")));
}
function TrainingTab(_ref6) {
  var _TRAINING$flatMap$fin;
  let {
    trainingDayId,
    setTrainingDayId,
    activeTraining,
    exerciseSets,
    exerciseNotes,
    updateExSets,
    updateExNote,
    activeWorkout,
    startWorkout,
    setWorkoutRest,
    finishWorkout
  } = _ref6;
  const workoutActive = !!activeWorkout;
  const workoutStart = (activeWorkout === null || activeWorkout === void 0 ? void 0 : activeWorkout.start) || null;
  const [localRest, setLocalRest] = useState({});
  const restTimers = workoutActive ? activeWorkout.restTimers || {} : localRest;
  const setRestTimers = workoutActive ? setWorkoutRest : setLocalRest;
  const [, setTick] = useState(0);
  const [expandedEx, setExpandedEx] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [conflictInfo, setConflictInfo] = useState(null);
  const elapsed = workoutStart ? Math.max(0, Math.floor((Date.now() - workoutStart) / 1000)) : 0;
  const ticking = workoutActive || Object.values(restTimers).some(Boolean);
  useEffect(() => {
    if (!ticking) return;
    const iv = setInterval(() => setTick(n => n + 1), 1000);
    return () => clearInterval(iv);
  }, [ticking]);
  const stopWorkout = () => {
    let wo = null;
    if (activeTraining && workoutStart) {
      const setsTotal = activeTraining.exercises.reduce((s, e) => s + (exerciseSets[e.id] || 0), 0);
      const exerciseLog = activeTraining.exercises.map(e => ({
        id: e.id,
        name: e.name,
        sets: exerciseSets[e.id] || 0,
        note: exerciseNotes[e.id] || ""
      }));
      wo = {
        date: activeWorkout.date,
        trainingId: activeTraining.id,
        trainingName: "G".concat(activeTraining.id, " \u2014 ").concat(activeTraining.name),
        durationSec: elapsed,
        setsTotal,
        exercises: exerciseLog,
        color: activeTraining.color
      };
    }
    finishWorkout(wo);
    setLocalRest({});
  };
  const restLeft = id => {
    const t = restTimers[id];
    if (!t) return 0;
    return Math.max(0, t.dur - Math.floor((Date.now() - t.start) / 1000));
  };
  const getActiveRestTimer = () => Object.entries(restTimers).find(_ref7 => {
    let [id, t] = _ref7;
    return t && restLeft(id) > 0;
  });
  const doStartTimer = ex => {
    if (ex.rest > 0) setRestTimers(p => ({
      ...p,
      [ex.id]: {
        start: Date.now(),
        dur: ex.rest
      }
    }));
  };
  const handleAddSet = ex => {
    const cur = exerciseSets[ex.id] || 0;
    if (ex.sets > 0 && cur >= ex.sets) return;
    updateExSets(ex.id, cur + 1);
    if (ex.rest > 0) {
      const active = getActiveRestTimer();
      if (active && active[0] !== ex.id && restLeft(active[0]) > 0) {
        const runningEx = activeTraining.exercises.find(e => e.id === active[0]);
        setConflictInfo({
          pendingEx: ex,
          runningExId: active[0],
          runningExName: (runningEx === null || runningEx === void 0 ? void 0 : runningEx.name) || "esercizio precedente"
        });
      } else {
        doStartTimer(ex);
      }
    }
  };
  const handleConflictConfirm = () => {
    if (conflictInfo) {
      setRestTimers(p => ({
        ...p,
        [conflictInfo.runningExId]: null
      }));
      doStartTimer(conflictInfo.pendingEx);
      setConflictInfo(null);
    }
  };
  const removeSet = ex => {
    const cur = exerciseSets[ex.id] || 0;
    if (cur > 0) updateExSets(ex.id, cur - 1);
    setRestTimers(p => ({
      ...p,
      [ex.id]: null
    }));
  };
  const openNote = ex => {
    setEditingNote(ex.id);
    setNoteText(exerciseNotes[ex.id] || "");
  };
  const saveNote = () => {
    if (editingNote) updateExNote(editingNote, noteText);
    setEditingNote(null);
  };
  const allDone = activeTraining && activeTraining.exercises.filter(e => e.sets > 0).every(e => (exerciseSets[e.id] || 0) >= e.sets);
  return React.createElement("div", null, conflictInfo && React.createElement("div", {
    className: "modal-bg"
  }, React.createElement("div", {
    className: "modal"
  }, React.createElement("p", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      marginBottom: 8
    }
  }, "\u23F1 Timer in corso"), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 14,
      marginBottom: 20
    }
  }, "Il recupero di ", React.createElement("strong", {
    style: {
      color: G.amber
    }
  }, conflictInfo.runningExName), " \xE8 ancora attivo. Vuoi interromperlo?"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setConflictInfo(null)
  }, "Annulla"), React.createElement("button", {
    className: "btn-a",
    style: {
      flex: 1
    },
    onClick: handleConflictConfirm
  }, "Interrompi e avvia")))), !workoutActive && React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 8
    }
  }, "Seleziona giorno"), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginBottom: 14
    }
  }, React.createElement("button", {
    onClick: () => setTrainingDayId(null),
    style: {
      padding: "11px",
      borderRadius: 12,
      border: "1px solid ".concat(trainingDayId === null ? G.muted : G.border),
      background: trainingDayId === null ? "#2E2E3E" : "transparent",
      color: trainingDayId === null ? G.text : G.muted,
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 500,
      fontSize: 13
    }
  }, "\uD83D\uDECC Riposo"), TRAINING.map(t => React.createElement("button", {
    key: t.id,
    onClick: () => setTrainingDayId(t.id),
    style: {
      padding: "11px",
      borderRadius: 12,
      border: "1px solid ".concat(trainingDayId === t.id ? t.color : G.border),
      background: trainingDayId === t.id ? "".concat(t.color, "18") : "transparent",
      color: trainingDayId === t.id ? t.color : G.muted,
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 500,
      fontSize: 12,
      textAlign: "left"
    }
  }, "G", t.id, " \u2014 ", t.name)))), !activeTraining && React.createElement("div", {
    className: "card",
    style: {
      textAlign: "center",
      padding: 36
    }
  }, React.createElement("p", {
    style: {
      fontSize: 36,
      marginBottom: 8
    }
  }, "\uD83D\uDECC"), React.createElement("p", {
    style: {
      color: G.muted
    }
  }, "Giorno di riposo")), activeTraining && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      background: workoutActive ? "#081A08" : "#0E0E18",
      border: "1px solid ".concat(workoutActive ? "#10B98135" : G.border),
      borderRadius: 16,
      padding: "16px",
      marginBottom: 14,
      textAlign: "center"
    }
  }, workoutActive ? React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      marginBottom: 4
    }
  }, "G", activeTraining.id, " ", activeTraining.name), React.createElement("p", {
    className: "num",
    style: {
      fontSize: 52,
      color: G.green,
      lineHeight: 1
    }
  }, fmtHMS(elapsed)), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      marginTop: 2
    }
  }, "tempo trascorso \xB7 iniziato alle ", new Date(workoutStart).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit"
  })), React.createElement("button", {
    className: "btn-r",
    style: {
      marginTop: 12
    },
    onClick: stopWorkout
  }, "\u23F9 Termina e salva")) : React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 10
    }
  }, "G", activeTraining.id, " \u2014 ", activeTraining.name), React.createElement("button", {
    className: "btn-a",
    style: {
      fontSize: 16,
      padding: "12px 36px"
    },
    onClick: startWorkout
  }, "\u25B6 Inizia workout"))), activeTraining.exercises.map((ex, idx) => {
    const sc = exerciseSets[ex.id] || 0,
      rl = restLeft(ex.id),
      isRest = rl > 0,
      open = expandedEx === ex.id,
      hasNote = !!exerciseNotes[ex.id],
      isSuper = ex.sets === 0,
      done = ex.sets > 0 && sc >= ex.sets;
    return React.createElement("div", {
      key: ex.id,
      style: {
        background: G.surface,
        borderRadius: 16,
        border: "1px solid ".concat(isRest ? G.green + "50" : done ? "#FBBF2430" : G.border),
        marginBottom: 10,
        overflow: "hidden"
      }
    }, React.createElement("div", {
      style: {
        padding: "13px 14px"
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        marginBottom: 8
      }
    }, React.createElement("span", {
      style: {
        background: done ? G.amber + "25" : activeTraining.color + "22",
        color: done ? G.amber : activeTraining.color,
        borderRadius: 8,
        width: 28,
        height: 28,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        fontWeight: 700,
        flexShrink: 0
      }
    }, idx + 1), React.createElement("div", {
      style: {
        flex: 1
      }
    }, React.createElement("p", {
      style: {
        fontWeight: 600,
        fontSize: 13,
        color: done ? G.muted : G.text,
        textDecoration: done ? "line-through" : "none"
      }
    }, ex.name), React.createElement("p", {
      style: {
        color: G.muted,
        fontSize: 11,
        marginTop: 2
      }
    }, ex.detail)), done && React.createElement("span", {
      style: {
        color: G.amber
      }
    }, "\u2713")), ex.note && React.createElement("div", {
      style: {
        background: "#1A1400",
        border: "1px solid #FBBF2420",
        borderRadius: 8,
        padding: "5px 10px",
        marginBottom: 8
      }
    }, React.createElement("p", {
      style: {
        color: "#F59E0B88",
        fontSize: 11
      }
    }, "\uD83D\uDCCB ", ex.note)), isRest && React.createElement("div", {
      style: {
        background: "#10B98115",
        border: "1px solid ".concat(G.green, "30"),
        borderRadius: 10,
        padding: "8px 12px",
        marginBottom: 8,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }
    }, React.createElement("span", {
      style: {
        color: G.green,
        fontSize: 12,
        fontWeight: 500
      }
    }, "\u23F1 Recupero"), React.createElement("span", {
      className: "num",
      style: {
        color: G.green,
        fontSize: 34,
        lineHeight: 1
      }
    }, fmtMS(rl))), !isSuper && React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0C0C14",
        borderRadius: 10,
        padding: "10px 13px",
        marginBottom: 8
      }
    }, React.createElement("div", null, React.createElement("p", {
      style: {
        color: G.muted,
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.08em"
      }
    }, "Serie"), React.createElement("p", {
      className: "num",
      style: {
        fontSize: 34,
        lineHeight: 1,
        color: done ? G.green : G.text
      }
    }, sc, ex.sets > 0 && React.createElement("span", {
      style: {
        fontSize: 16,
        color: G.muted
      }
    }, "/", ex.sets))), React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, React.createElement("button", {
      onClick: () => removeSet(ex),
      style: {
        width: 36,
        height: 36,
        borderRadius: 8,
        border: "1px solid ".concat(G.border),
        background: "none",
        color: G.red,
        cursor: "pointer",
        fontSize: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, "\u2212"), React.createElement("button", {
      onClick: () => handleAddSet(ex),
      style: {
        width: 46,
        height: 36,
        borderRadius: 8,
        border: "none",
        background: done ? G.green : G.amber,
        color: "#08080E",
        cursor: "pointer",
        fontSize: 20,
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, "+"))), isSuper && React.createElement("div", {
      style: {
        background: "#8B5CF615",
        border: "1px solid #8B5CF630",
        borderRadius: 8,
        padding: "5px 10px",
        marginBottom: 8
      }
    }, React.createElement("p", {
      style: {
        color: "#8B5CF6",
        fontSize: 11
      }
    }, "\uD83D\uDD17 Superset \u2014 con esercizio precedente")), hasNote && React.createElement("div", {
      style: {
        background: "#3B82F610",
        border: "1px solid #3B82F625",
        borderRadius: 8,
        padding: "5px 10px",
        marginBottom: 8
      }
    }, React.createElement("p", {
      style: {
        color: G.blue,
        fontSize: 12
      }
    }, "\uD83D\uDCDD ", exerciseNotes[ex.id])), React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, React.createElement("button", {
      onClick: () => setExpandedEx(open ? null : ex.id),
      style: {
        flex: 1,
        background: "none",
        border: "1px solid ".concat(open ? activeTraining.color : G.border),
        borderRadius: 8,
        color: open ? activeTraining.color : G.muted,
        padding: "7px",
        cursor: "pointer",
        fontFamily: "'DM Sans',system-ui",
        fontSize: 11,
        fontWeight: 500
      }
    }, open ? "▲ Chiudi" : "🔄 Alternative"), React.createElement("button", {
      onClick: () => openNote(ex),
      style: {
        flex: 1,
        background: "none",
        border: "1px solid ".concat(hasNote ? G.blue : G.border),
        borderRadius: 8,
        color: hasNote ? G.blue : G.muted,
        padding: "7px",
        cursor: "pointer",
        fontFamily: "'DM Sans',system-ui",
        fontSize: 11,
        fontWeight: 500
      }
    }, "\u270F\uFE0F ", hasNote ? "Nota" : "Nota"))), open && React.createElement("div", {
      style: {
        borderTop: "1px solid ".concat(G.border),
        padding: "10px 14px",
        background: "#0A0A12"
      }
    }, React.createElement("p", {
      style: {
        color: G.muted,
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        marginBottom: 8
      }
    }, "Se l'attrezzo \xE8 occupato"), ex.alts.map((alt, i) => React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 0",
        borderBottom: i < ex.alts.length - 1 ? "1px solid ".concat(G.border) : "none"
      }
    }, React.createElement("span", {
      style: {
        color: activeTraining.color,
        fontSize: 13
      }
    }, "\u2192"), React.createElement("p", {
      style: {
        color: G.text,
        fontSize: 13
      }
    }, alt)))));
  }), allDone && React.createElement("div", {
    style: {
      background: "#10B98118",
      border: "1px solid #10B98130",
      borderRadius: 14,
      padding: 18,
      textAlign: "center",
      marginTop: 4
    }
  }, React.createElement("p", {
    style: {
      fontSize: 28,
      marginBottom: 4
    }
  }, "\uD83C\uDF89"), React.createElement("p", {
    style: {
      color: G.green,
      fontWeight: 600
    }
  }, "Workout completato!"), workoutActive && React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 13,
      marginTop: 4
    }
  }, "Tempo: ", fmtHMS(elapsed)))), editingNote && React.createElement("div", {
    className: "modal-bg"
  }, React.createElement("div", {
    className: "modal"
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 16,
      marginBottom: 14
    }
  }, "\uD83D\uDCDD ", (_TRAINING$flatMap$fin = TRAINING.flatMap(t => t.exercises).find(e => e.id === editingNote)) === null || _TRAINING$flatMap$fin === void 0 ? void 0 : _TRAINING$flatMap$fin.name), React.createElement("textarea", {
    value: noteText,
    onChange: e => setNoteText(e.target.value),
    placeholder: "Es. Carico: 60kg. Note sull'esecuzione\u2026",
    style: {
      width: "100%",
      background: "#0C0C14",
      border: "1px solid ".concat(G.border),
      borderRadius: 10,
      padding: 12,
      color: G.text,
      fontSize: 14,
      fontFamily: "'DM Sans',system-ui",
      height: 90,
      outline: "none"
    }
  }), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 12
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setEditingNote(null)
  }, "Annulla"), React.createElement("button", {
    className: "btn-a",
    style: {
      flex: 1
    },
    onClick: saveNote
  }, "Salva")))));
}
function StoricoTab(_ref8) {
  let {
    workoutHistory,
    weightLog,
    onDeleteWorkout,
    onEditWorkout
  } = _ref8;
  const [expanded, setExpanded] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [editForm, setEditForm] = useState({});
  const sorted = [...workoutHistory].map((wo, origIdx) => ({
    ...wo,
    origIdx
  })).reverse();
  const confirmDelete = () => {
    onDeleteWorkout(deleteConfirm);
    setDeleteConfirm(null);
    setExpanded(null);
  };
  const openEdit = wo => {
    setEditModal({
      origIdx: wo.origIdx,
      wo
    });
    setEditForm({
      trainingName: wo.trainingName,
      date: wo.date,
      durationSec: wo.durationSec
    });
  };
  const saveEdit = () => {
    onEditWorkout(editModal.origIdx, {
      ...editModal.wo,
      ...editForm,
      durationSec: parseInt(editForm.durationSec) || 0
    });
    setEditModal(null);
  };
  return React.createElement("div", null, deleteConfirm !== null && React.createElement("div", {
    className: "modal-bg"
  }, React.createElement("div", {
    className: "modal"
  }, React.createElement("p", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      marginBottom: 8
    }
  }, "\uD83D\uDDD1 Elimina sessione?"), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 14,
      marginBottom: 20
    }
  }, "Azione irreversibile. La sessione verr\xE0 rimossa dallo storico."), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setDeleteConfirm(null)
  }, "Annulla"), React.createElement("button", {
    style: {
      flex: 1,
      background: G.red,
      border: "none",
      borderRadius: 10,
      color: "#fff",
      cursor: "pointer",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 700,
      fontSize: 14,
      padding: "12px"
    },
    onClick: confirmDelete
  }, "Elimina")))), editModal && React.createElement("div", {
    className: "modal-bg"
  }, React.createElement("div", {
    className: "modal"
  }, React.createElement("p", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      marginBottom: 14
    }
  }, "\u270F\uFE0F Modifica sessione"), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, [{
    l: "Nome sessione",
    k: "trainingName",
    t: "text"
  }, {
    l: "Data",
    k: "date",
    t: "date"
  }, {
    l: "Durata (secondi)",
    k: "durationSec",
    t: "number"
  }].map(f => React.createElement("div", {
    key: f.k
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 4
    }
  }, f.l), React.createElement("input", {
    type: f.t,
    className: "inp",
    value: editForm[f.k] || "",
    onChange: e => setEditForm(p => ({
      ...p,
      [f.k]: e.target.value
    }))
  })))), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 14
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setEditModal(null)
  }, "Annulla"), React.createElement("button", {
    className: "btn-a",
    style: {
      flex: 1
    },
    onClick: saveEdit
  }, "Salva")))), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 12
    }
  }, "Sessioni (", workoutHistory.length, ")"), sorted.length === 0 && React.createElement("div", {
    className: "card",
    style: {
      textAlign: "center",
      padding: 36
    }
  }, React.createElement("p", {
    style: {
      fontSize: 32,
      marginBottom: 8
    }
  }, "\uD83D\uDCCB"), React.createElement("p", {
    style: {
      color: G.muted
    }
  }, "Nessuna sessione ancora")), sorted.map((wo, i) => {
    const open = expanded === i;
    return React.createElement("div", {
      key: i,
      className: "card",
      style: {
        border: "1px solid ".concat(open ? wo.color || G.amber : G.border)
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, React.createElement("div", {
      style: {
        flex: 1
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 4
      }
    }, React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: wo.color || G.amber,
        flexShrink: 0,
        display: "inline-block"
      }
    }), React.createElement("p", {
      style: {
        fontWeight: 600,
        fontSize: 14
      }
    }, wo.trainingName)), React.createElement("p", {
      style: {
        color: G.muted,
        fontSize: 12
      }
    }, dateLabel(wo.date)), React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        marginTop: 5
      }
    }, React.createElement("span", {
      style: {
        color: G.text,
        fontSize: 12
      }
    }, "\u23F1 ", fmtHMS(wo.durationSec)), React.createElement("span", {
      style: {
        color: G.text,
        fontSize: 12
      }
    }, "\uD83D\uDCAA ", wo.setsTotal, " serie"))), React.createElement("button", {
      onClick: () => setExpanded(open ? null : i),
      style: {
        background: "none",
        border: "none",
        color: G.muted,
        cursor: "pointer",
        fontSize: 20,
        padding: "4px 6px"
      }
    }, open ? "▲" : "▼")), open && React.createElement(React.Fragment, null, React.createElement("div", {
      style: {
        marginTop: 12,
        borderTop: "1px solid ".concat(G.border),
        paddingTop: 12
      }
    }, wo.exercises && wo.exercises.filter(e => e.sets > 0 || e.note).map((e, j) => React.createElement("div", {
      key: j,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "6px 0",
        borderBottom: "1px solid ".concat(G.border, "22")
      }
    }, React.createElement("div", null, React.createElement("p", {
      style: {
        fontSize: 13,
        fontWeight: 500
      }
    }, e.name), e.note && React.createElement("p", {
      style: {
        color: G.blue,
        fontSize: 11,
        marginTop: 2
      }
    }, "\uD83D\uDCDD ", e.note)), e.sets > 0 && React.createElement("span", {
      className: "tag",
      style: {
        background: "#FBBF2415",
        color: G.amber,
        fontSize: 11
      }
    }, e.sets, " serie")))), React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        marginTop: 12
      }
    }, React.createElement("button", {
      onClick: () => openEdit(wo),
      style: {
        flex: 1,
        background: "none",
        border: "1px solid ".concat(G.border),
        borderRadius: 8,
        color: G.muted,
        padding: "8px",
        cursor: "pointer",
        fontFamily: "'DM Sans',system-ui",
        fontSize: 12
      }
    }, "\u270F\uFE0F Modifica"), React.createElement("button", {
      onClick: () => setDeleteConfirm(wo.origIdx),
      style: {
        flex: 1,
        background: "#F8717115",
        border: "1px solid #F8717135",
        borderRadius: 8,
        color: G.red,
        padding: "8px",
        cursor: "pointer",
        fontFamily: "'DM Sans',system-ui",
        fontSize: 12
      }
    }, "\uD83D\uDDD1 Elimina"))));
  }), weightLog.length > 0 && React.createElement(React.Fragment, null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 10,
      marginTop: 4
    }
  }, "Storico peso"), React.createElement("div", {
    className: "card"
  }, [...weightLog].reverse().map((e, i, arr) => {
    const prev = arr[i + 1],
      delta = prev ? e.weight - prev.weight : 0;
    return React.createElement("div", {
      key: e.date,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        borderBottom: i < arr.length - 1 ? "1px solid ".concat(G.border) : "none",
        alignItems: "center"
      }
    }, React.createElement("span", {
      style: {
        color: G.muted,
        fontSize: 13
      }
    }, dateLabel(e.date)), React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, delta !== 0 && React.createElement("span", {
      style: {
        fontSize: 12,
        color: delta < 0 ? G.green : G.red
      }
    }, delta < 0 ? "↓" : "↑", Math.abs(delta).toFixed(1)), React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, e.weight, " kg")));
  }))));
}
function ObiettiviTab(_ref9) {
  let {
    goals,
    setGoals,
    weightLog,
    workoutHistory,
    foodLog
  } = _ref9;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    ...goals
  });
  const forecast = useMemo(() => {
    const wl = [{
      date: goals.startDate,
      weight: goals.startWeight
    }, ...weightLog];
    if (wl.length < 2) return null;
    const t0 = new Date(wl[0].date).getTime();
    const pts = wl.map(w => ({
      x: (new Date(w.date).getTime() - t0) / 86400000,
      y: w.weight
    }));
    const n = pts.length,
      sumX = pts.reduce((s, p) => s + p.x, 0),
      sumY = pts.reduce((s, p) => s + p.y, 0),
      sumXY = pts.reduce((s, p) => s + p.x * p.y, 0),
      sumX2 = pts.reduce((s, p) => s + p.x * p.x, 0);
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    const daysToTarget = (new Date(goals.targetDate) - new Date(goals.startDate)) / 86400000;
    const projWeight = intercept + slope * daysToTarget;
    const neededRate = (goals.startWeight - goals.targetWeight) / daysToTarget * 7;
    const actualRate = Math.abs(slope) * 7;
    const onTrack = slope < 0 && actualRate >= neededRate * 0.8;
    const totalDays = Math.max(Math.ceil(daysToTarget), pts[pts.length - 1].x) + 14;
    const projPoints = [];
    for (let d = 0; d <= totalDays; d += 7) projPoints.push({
      x: d,
      y: Math.max(goals.targetWeight - 2, intercept + slope * d)
    });
    const last7 = foodLog.filter(e => {
      const d = new Date(e.date);
      const now = new Date();
      return (now - d) / 86400000 <= 7;
    });
    const avgKcal = last7.length ? Math.round(last7.reduce((s, e) => s + e.kcal, 0) / 7) : null;
    return {
      slope,
      intercept,
      projWeight,
      actualRate,
      neededRate,
      onTrack,
      projPoints,
      pts,
      daysToTarget,
      totalDays,
      avgKcal
    };
  }, [goals, weightLog, foodLog]);
  const W = 320,
    H = 120;
  const allY = forecast ? [...forecast.pts.map(p => p.y), ...forecast.projPoints.map(p => p.y), goals.targetWeight - 1] : [];
  const minY = allY.length ? Math.min(...allY) - 0.5 : 60,
    maxY = allY.length ? Math.max(...allY) + 0.5 : 90;
  const maxX = forecast ? forecast.totalDays : 60;
  const cx = x => x / maxX * W,
    cy = y => H - (y - minY) / (maxY - minY) * H;
  const last30 = workoutHistory.filter(w => (new Date() - new Date(w.date)) / 86400000 <= 30);
  const avgDuration = last30.length ? Math.round(last30.reduce((s, w) => s + w.durationSec, 0) / last30.length / 60) : 0;
  return React.createElement("div", null, forecast && React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 15
    }
  }, "\uD83D\uDCC8 Forecasting"), React.createElement("span", {
    className: "tag",
    style: {
      background: forecast.onTrack ? "#10B98118" : "#F8717118",
      color: forecast.onTrack ? G.green : G.red
    }
  }, forecast.onTrack ? "✓ In target" : "⚠ Sotto ritmo")), React.createElement("svg", {
    viewBox: "0 0 ".concat(W, " ").concat(H + 20),
    style: {
      width: "100%",
      overflow: "visible",
      marginBottom: 8
    }
  }, React.createElement("line", {
    x1: "0",
    y1: cy(goals.targetWeight),
    x2: W,
    y2: cy(goals.targetWeight),
    stroke: G.amber,
    strokeWidth: "1",
    strokeDasharray: "4 4",
    opacity: ".5"
  }), React.createElement("text", {
    x: W,
    y: cy(goals.targetWeight) - 3,
    fill: G.amber,
    fontSize: "9",
    textAnchor: "end",
    opacity: ".8"
  }, "target ", goals.targetWeight, "kg"), React.createElement("polyline", {
    points: forecast.projPoints.map(p => "".concat(cx(p.x), ",").concat(cy(p.y))).join(" "),
    fill: "none",
    stroke: G.green,
    strokeWidth: "1.5",
    strokeDasharray: "5 3",
    opacity: ".7"
  }), React.createElement("polyline", {
    points: forecast.pts.map(p => "".concat(cx(p.x), ",").concat(cy(p.y))).join(" "),
    fill: "none",
    stroke: G.amber,
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), forecast.pts.map((p, i) => React.createElement("circle", {
    key: i,
    cx: cx(p.x),
    cy: cy(p.y),
    r: "3",
    fill: G.amber
  })), React.createElement("line", {
    x1: cx(forecast.daysToTarget),
    y1: "0",
    x2: cx(forecast.daysToTarget),
    y2: H,
    stroke: G.muted,
    strokeWidth: "1",
    strokeDasharray: "3 3",
    opacity: ".4"
  }), React.createElement("text", {
    x: cx(forecast.daysToTarget),
    y: H + 16,
    fill: G.muted,
    fontSize: "9",
    textAnchor: "middle"
  }, shortDate(goals.targetDate)), React.createElement("text", {
    x: "0",
    y: H + 16,
    fill: G.muted,
    fontSize: "9"
  }, shortDate(goals.startDate))), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      marginTop: 4
    }
  }, [{
    l: "Ritmo attuale",
    v: "\u2212".concat(forecast.actualRate.toFixed(2), " kg/sett"),
    c: G.amber
  }, {
    l: "Ritmo necessario",
    v: "\u2212".concat(forecast.neededRate.toFixed(2), " kg/sett"),
    c: forecast.onTrack ? G.green : G.red
  }, {
    l: "Proiezione ".concat(shortDate(goals.targetDate)),
    v: "".concat(forecast.projWeight.toFixed(1), " kg"),
    c: G.text
  }, {
    l: "Media kcal/giorno",
    v: forecast.avgKcal ? "".concat(forecast.avgKcal, " kcal") : "—",
    c: G.blue
  }].map(s => React.createElement("div", {
    key: s.l,
    style: {
      background: "#0C0C14",
      borderRadius: 10,
      padding: "10px 12px"
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 4
    }
  }, s.l), React.createElement("p", {
    style: {
      color: s.c,
      fontWeight: 600,
      fontSize: 14
    }
  }, s.v)))), React.createElement("div", {
    style: {
      marginTop: 12,
      background: forecast.onTrack ? "#10B98110" : "#F8717110",
      border: "1px solid ".concat(forecast.onTrack ? G.green + "25" : G.red + "25"),
      borderRadius: 10,
      padding: "10px 12px"
    }
  }, React.createElement("p", {
    style: {
      color: forecast.onTrack ? G.green : G.red,
      fontSize: 13,
      fontWeight: 500
    }
  }, forecast.onTrack ? "💚 Sei in linea. Mantieni il deficit e il ritmo di allenamento." : "\u26A0 Al ritmo attuale arrivi a ".concat(forecast.projWeight.toFixed(1), " kg. Aumenta il deficit di ~").concat(Math.round((forecast.neededRate - forecast.actualRate) * 1000 / 7), " kcal/giorno.")))), !forecast && React.createElement("div", {
    className: "card",
    style: {
      textAlign: "center",
      padding: 28
    }
  }, React.createElement("p", {
    style: {
      fontSize: 28,
      marginBottom: 8
    }
  }, "\uD83D\uDCCA"), React.createElement("p", {
    style: {
      color: G.muted
    }
  }, "Registra il peso per 2+ giorni per attivare il forecasting")), workoutHistory.length > 0 && React.createElement("div", {
    className: "card"
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 14,
      marginBottom: 12
    }
  }, "\uD83D\uDCCA Statistiche"), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8
    }
  }, [{
    l: "Sessioni tot.",
    v: workoutHistory.length,
    c: G.blue
  }, {
    l: "Ultimi 30gg",
    v: last30.length,
    c: G.amber
  }, {
    l: "Durata media",
    v: "".concat(avgDuration, "m"),
    c: G.green
  }].map(s => React.createElement("div", {
    key: s.l,
    style: {
      background: "#0C0C14",
      borderRadius: 10,
      padding: "10px 8px",
      textAlign: "center"
    }
  }, React.createElement("p", {
    className: "num",
    style: {
      fontSize: 22,
      color: s.c
    }
  }, s.v), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 2,
      lineHeight: 1.3
    }
  }, s.l))))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12
    }
  }, React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 15
    }
  }, "\uD83C\uDFAF Obiettivi"), React.createElement("button", {
    onClick: () => {
      setForm({
        ...goals
      });
      setEditing(!editing);
    },
    style: {
      background: "none",
      border: "none",
      color: G.amber,
      cursor: "pointer",
      fontSize: 13,
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 500
    }
  }, editing ? "Annulla" : "Modifica")), !editing ? React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, [{
    l: "Peso iniziale",
    v: "".concat(goals.startWeight, " kg")
  }, {
    l: "Peso target",
    v: "".concat(goals.targetWeight, " kg")
  }, {
    l: "Data inizio",
    v: dateLabel(goals.startDate)
  }, {
    l: "Data target",
    v: dateLabel(goals.targetDate)
  }, {
    l: "BF% target",
    v: "".concat(goals.targetBf || "—", "%")
  }, {
    l: "Giorni rimasti",
    v: Math.max(0, daysUntil(goals.targetDate))
  }].map(g => React.createElement("div", {
    key: g.l,
    style: {
      background: "#0C0C14",
      borderRadius: 10,
      padding: "10px 12px"
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      marginBottom: 4
    }
  }, g.l), React.createElement("p", {
    style: {
      fontWeight: 600,
      fontSize: 14
    }
  }, g.v)))) : React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, [{
    l: "Peso iniziale (kg)",
    k: "startWeight",
    t: "number"
  }, {
    l: "Peso target (kg)",
    k: "targetWeight",
    t: "number"
  }, {
    l: "BF% target",
    k: "targetBf",
    t: "number"
  }, {
    l: "Data inizio",
    k: "startDate",
    t: "date"
  }, {
    l: "Data target",
    k: "targetDate",
    t: "date"
  }].map(f => React.createElement("div", {
    key: f.k
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 12,
      marginBottom: 4
    }
  }, f.l), React.createElement("input", {
    type: f.t,
    className: "inp",
    value: form[f.k],
    onChange: e => setForm(p => ({
      ...p,
      [f.k]: f.t === "number" ? parseFloat(e.target.value) : e.target.value
    }))
  }))), React.createElement("button", {
    className: "btn-a",
    style: {
      width: "100%"
    },
    onClick: () => {
      setGoals(form);
      setEditing(false);
    }
  }, "Salva obiettivi"))));
}
function PesoTab(_ref10) {
  var _chartData$, _chartData;
  let {
    weightLog,
    latestWeight,
    logWeight,
    goals
  } = _ref10;
  const [input, setInput] = useState(""),
    [saved, setSaved] = useState(false);
  const weightPct = Math.min(100, Math.max(0, (goals.startWeight - latestWeight) / (goals.startWeight - goals.targetWeight) * 100));
  const handleLog = () => {
    const w = parseFloat(input.replace(",", "."));
    if (!w || w < 40 || w > 200) return;
    logWeight(w);
    setInput("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  const chartData = [{
    date: goals.startDate,
    weight: goals.startWeight
  }, ...weightLog].slice(-20);
  const minW = Math.min(...chartData.map(d => d.weight), goals.targetWeight) - 0.5,
    maxW = Math.max(...chartData.map(d => d.weight)) + 0.5;
  const W = 320,
    H = 100,
    xOf = i => i / Math.max(chartData.length - 1, 1) * W,
    yOf = v => H - (v - minW) / (maxW - minW) * H;
  const pts = chartData.map((d, i) => "".concat(xOf(i), ",").concat(yOf(d.weight))).join(" ");
  const area = "M".concat(xOf(0), ",").concat(H, " ") + chartData.map((d, i) => "L".concat(xOf(i), ",").concat(yOf(d.weight))).join(" ") + " L".concat(xOf(chartData.length - 1), ",").concat(H, " Z");
  return React.createElement("div", null, React.createElement("div", {
    className: "card"
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 10
    }
  }, "Registra peso"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    className: "inp",
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") handleLog();
    },
    placeholder: "es. 85,4",
    style: {
      flex: 1
    }
  }), React.createElement("button", {
    onClick: handleLog,
    style: {
      background: saved ? G.green : G.amber,
      color: "#08080E",
      border: "none",
      borderRadius: 10,
      padding: "10px 18px",
      fontFamily: "'DM Sans',system-ui",
      fontWeight: 600,
      fontSize: 14,
      cursor: "pointer",
      transition: "background .3s",
      whiteSpace: "nowrap"
    }
  }, saved ? "✓ Salvato" : "Salva"))), React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      marginBottom: 10
    }
  }, [{
    l: "Attuale",
    v: "".concat(latestWeight, "kg"),
    c: G.text
  }, {
    l: "Perso",
    v: "\u2212".concat((goals.startWeight - latestWeight).toFixed(1), "kg"),
    c: G.green
  }, {
    l: "Al target",
    v: "".concat((latestWeight - goals.targetWeight).toFixed(1), "kg"),
    c: G.amber
  }].map(s => React.createElement("div", {
    key: s.l,
    className: "card",
    style: {
      margin: 0,
      textAlign: "center",
      padding: "12px 6px"
    }
  }, React.createElement("p", {
    style: {
      color: s.c,
      fontWeight: 700,
      fontSize: 15
    }
  }, s.v), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      marginTop: 3
    }
  }, s.l)))), React.createElement("div", {
    className: "card"
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 12
    }
  }, "Andamento"), React.createElement("svg", {
    viewBox: "0 0 ".concat(W, " ").concat(H + 20),
    style: {
      width: "100%",
      overflow: "visible"
    }
  }, React.createElement("line", {
    x1: "0",
    y1: yOf(goals.targetWeight),
    x2: W,
    y2: yOf(goals.targetWeight),
    stroke: G.amber,
    strokeWidth: "1",
    strokeDasharray: "4 4",
    opacity: ".5"
  }), React.createElement("text", {
    x: W,
    y: yOf(goals.targetWeight) - 3,
    fill: G.amber,
    fontSize: "9",
    textAnchor: "end",
    opacity: ".7"
  }, "target"), React.createElement("path", {
    d: area,
    fill: "".concat(G.amber, "12")
  }), React.createElement("polyline", {
    points: pts,
    fill: "none",
    stroke: G.amber,
    strokeWidth: "2",
    strokeLinejoin: "round"
  }), chartData.map((d, i) => React.createElement("circle", {
    key: i,
    cx: xOf(i),
    cy: yOf(d.weight),
    r: "3",
    fill: G.amber
  })), React.createElement("text", {
    x: "0",
    y: H + 16,
    fill: G.muted,
    fontSize: "9"
  }, (_chartData$ = chartData[0]) === null || _chartData$ === void 0 ? void 0 : _chartData$.date.slice(5)), React.createElement("text", {
    x: W,
    y: H + 16,
    fill: G.muted,
    fontSize: "9",
    textAnchor: "end"
  }, (_chartData = chartData[chartData.length - 1]) === null || _chartData === void 0 ? void 0 : _chartData.date.slice(5))), React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      color: G.muted,
      marginBottom: 4
    }
  }, React.createElement("span", null, goals.startWeight, " kg"), React.createElement("span", null, goals.targetWeight, " kg")), React.createElement("div", {
    className: "pbar",
    style: {
      height: 8
    }
  }, React.createElement("div", {
    style: {
      background: "linear-gradient(90deg,#10B981,#FBBF24)",
      width: "".concat(weightPct, "%"),
      height: "100%",
      borderRadius: 99
    }
  })), React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textAlign: "center",
      marginTop: 5
    }
  }, weightPct.toFixed(0), "% completato"))), weightLog.length > 0 && React.createElement("div", {
    className: "card"
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      marginBottom: 10
    }
  }, "Storico"), [...weightLog].reverse().slice(0, 15).map((e, i, arr) => {
    const prev = arr[i + 1],
      delta = prev ? e.weight - prev.weight : 0;
    return React.createElement("div", {
      key: e.date,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        borderBottom: i < arr.length - 1 ? "1px solid ".concat(G.border) : "none",
        alignItems: "center"
      }
    }, React.createElement("span", {
      style: {
        color: G.muted,
        fontSize: 13
      }
    }, dateLabel(e.date)), React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, delta !== 0 && React.createElement("span", {
      style: {
        fontSize: 12,
        color: delta < 0 ? G.green : G.red
      }
    }, delta < 0 ? "↓" : "↑", Math.abs(delta).toFixed(1)), React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, e.weight, " kg")));
  })));
}
function App() {
  var _appData$dayLogs, _appData$dayLogs2, _wl$trainingDayId;
  const [tab, setTab] = useState("home");
  const [appData, setAppData] = useState(null);
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [, setDayTick] = useState(0);
  useEffect(() => {
    setAppData(loadData());
  }, []);
  useEffect(() => {
    const check = () => {
      const d = localDate();
      if (d !== TODAY) {
        TODAY = d;
        setDayTick(n => n + 1);
      }
    };
    const iv = setInterval(check, 60000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(iv);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  const persist = fn => setAppData(prev => {
    const nd = fn(prev);
    saveData(nd);
    return nd;
  });
  if (!appData) return React.createElement("div", {
    style: {
      background: G.bg,
      color: G.muted,
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, "Caricamento\u2026");
  const goals = appData.goals || DEFAULT_GOALS;
  const tl = ((_appData$dayLogs = appData.dayLogs) === null || _appData$dayLogs === void 0 ? void 0 : _appData$dayLogs[TODAY]) || {};
  const dayType = tl.dayType || "A",
    completedMeals = tl.meals || [];
  const activeWorkout = appData.activeWorkout || null;
  const workDay = (activeWorkout === null || activeWorkout === void 0 ? void 0 : activeWorkout.date) || TODAY;
  const wl = ((_appData$dayLogs2 = appData.dayLogs) === null || _appData$dayLogs2 === void 0 ? void 0 : _appData$dayLogs2[workDay]) || {};
  const trainingDayId = (_wl$trainingDayId = wl.trainingDayId) !== null && _wl$trainingDayId !== void 0 ? _wl$trainingDayId : null;
  const exerciseSets = wl.exerciseSets || {},
    exerciseNotes = wl.exerciseNotes || {};
  const foodLog = appData.foodLog || [];
  const updDay = (day, patch) => persist(d => {
    var _d$dayLogs, _d$dayLogs2;
    return {
      ...d,
      dayLogs: {
        ...d.dayLogs,
        [day]: {
          ...(((_d$dayLogs = d.dayLogs) === null || _d$dayLogs === void 0 ? void 0 : _d$dayLogs[day]) || {}),
          ...patch(((_d$dayLogs2 = d.dayLogs) === null || _d$dayLogs2 === void 0 ? void 0 : _d$dayLogs2[day]) || {})
        }
      }
    };
  });
  const toggleMeal = id => updDay(TODAY, l => {
    const m = l.meals || [];
    return {
      meals: m.includes(id) ? m.filter(x => x !== id) : [...m, id]
    };
  });
  const setDayType = t => updDay(TODAY, () => ({
    dayType: t,
    meals: []
  }));
  const setTrainingDayId = id => updDay(workDay, () => ({
    trainingDayId: id,
    exerciseSets: {}
  }));
  const updateExSets = (id, n) => updDay(workDay, l => ({
    exerciseSets: {
      ...(l.exerciseSets || {}),
      [id]: n
    }
  }));
  const updateExNote = (id, v) => updDay(workDay, l => ({
    exerciseNotes: {
      ...(l.exerciseNotes || {}),
      [id]: v
    }
  }));
  const logWeight = w => persist(d => ({
    ...d,
    weightLog: [...(d.weightLog || []).filter(e => e.date !== TODAY), {
      date: TODAY,
      weight: w
    }].sort((a, b) => a.date.localeCompare(b.date))
  }));
  const setGoals = g => persist(d => ({
    ...d,
    goals: g
  }));
  const startWorkout = () => persist(d => ({
    ...d,
    activeWorkout: {
      date: TODAY,
      start: Date.now(),
      restTimers: {}
    }
  }));
  const setWorkoutRest = fn => persist(d => d.activeWorkout ? {
    ...d,
    activeWorkout: {
      ...d.activeWorkout,
      restTimers: fn(d.activeWorkout.restTimers || {})
    }
  } : d);
  const finishWorkout = wo => persist(d => ({
    ...d,
    workoutHistory: wo ? [...(d.workoutHistory || []), wo] : d.workoutHistory || [],
    activeWorkout: null
  }));
  const onDeleteWorkout = idx => persist(d => {
    const wh = [...(d.workoutHistory || [])];
    wh.splice(idx, 1);
    return {
      ...d,
      workoutHistory: wh
    };
  });
  const onEditWorkout = (idx, updated) => persist(d => {
    const wh = [...(d.workoutHistory || [])];
    wh[idx] = updated;
    return {
      ...d,
      workoutHistory: wh
    };
  });
  const addFood = entry => persist(d => ({
    ...d,
    foodLog: [...(d.foodLog || []), entry]
  }));
  const removeFood = id => persist(d => ({
    ...d,
    foodLog: (d.foodLog || []).filter(e => e.id !== id)
  }));
  const diet = DIET[dayType];
  const todayFood = foodLog.filter(e => e.date === TODAY);
  const foodTotals = todayFood.reduce((s, e) => ({
    kcal: s.kcal + e.kcal,
    p: s.p + e.protein,
    c: s.c + e.carbs,
    f: s.f + e.fat
  }), {
    kcal: 0,
    p: 0,
    c: 0,
    f: 0
  });
  const kcalDone = diet.meals.filter(m => completedMeals.includes(m.id)).reduce((s, m) => s + m.kcal, 0);
  const mealsDone = diet.meals.filter(m => completedMeals.includes(m.id)).length;
  const activeTraining = TRAINING.find(t => t.id === trainingDayId) || null;
  const weightLog = appData.weightLog || [];
  const workoutHistory = appData.workoutHistory || [];
  const latestWeight = weightLog.length ? weightLog[weightLog.length - 1].weight : goals.startWeight;
  const weightPct = Math.min(100, Math.max(0, (goals.startWeight - latestWeight) / (goals.startWeight - goals.targetWeight) * 100));
  const exDone = activeTraining ? activeTraining.exercises.filter(e => e.sets > 0 && (exerciseSets[e.id] || 0) >= e.sets).length : 0;
  const TABS = [{
    id: "home",
    l: "Home",
    p: React.createElement("path", {
      d: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"
    })
  }, {
    id: "diario",
    l: "Diario",
    p: React.createElement("path", {
      d: "M18.5 3H6c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h12.5c.83 0 1.5-.67 1.5-1.5v-15c0-.83-.67-1.5-1.5-1.5zM18 19H6V5h12v14zm-2-9H8v-2h8v2zm-4 4H8v-2h4v2z"
    })
  }, {
    id: "peso",
    l: "Peso",
    p: React.createElement("path", {
      d: "M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H4V5h16v14zM12 6c-2.76 0-5 2.24-5 5h3.59l1.7-2.95 1.74 1-1.13 1.95H17c0-2.76-2.24-5-5-5z"
    })
  }, {
    id: "training",
    l: "Gym",
    p: React.createElement("path", {
      d: "M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"
    })
  }, {
    id: "storico",
    l: "Storico",
    p: React.createElement("path", {
      d: "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"
    })
  }, {
    id: "target",
    l: "Target",
    p: React.createElement(React.Fragment, null, React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3",
      fill: "currentColor"
    }), React.createElement("path", {
      d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"
    }), React.createElement("path", {
      d: "M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
    }))
  }];
  return React.createElement("div", {
    style: {
      background: G.bg,
      minHeight: "100vh",
      color: G.text,
      fontFamily: "'DM Sans',system-ui,sans-serif",
      maxWidth: 430,
      margin: "0 auto",
      paddingBottom: 72
    }
  }, React.createElement("div", {
    style: {
      padding: "max(env(safe-area-inset-top),18px) 16px 8px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: G.bg,
      position: "sticky",
      top: 0,
      zIndex: 50,
      borderBottom: "1px solid ".concat(G.border)
    }
  }, React.createElement("div", null, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10,
      letterSpacing: "0.1em",
      textTransform: "uppercase"
    }
  }, new Date().toLocaleDateString("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long"
  })), React.createElement("h1", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      marginTop: 1
    }
  }, "Giulio \uD83D\uDCAA")), React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, React.createElement("p", {
    style: {
      color: G.muted,
      fontSize: 10
    }
  }, "obiettivo"), React.createElement("p", {
    className: "num",
    style: {
      fontSize: 26,
      color: G.amber,
      lineHeight: 1
    }
  }, goals.targetWeight, " ", React.createElement("span", {
    style: {
      fontSize: 13
    }
  }, "kg")))), React.createElement("div", {
    style: {
      padding: "10px 14px 0"
    }
  }, tab === "home" && React.createElement(HomeTab, {
    diet: diet,
    dayType: dayType,
    foodTotals: foodTotals,
    mealsDone: mealsDone,
    activeTraining: activeTraining,
    latestWeight: latestWeight,
    weightPct: weightPct,
    goals: goals,
    exDone: exDone,
    workoutHistory: workoutHistory
  }), tab === "diario" && React.createElement(DiarioTab, {
    foodLog: foodLog,
    addFood: addFood,
    removeFood: removeFood,
    diet: diet,
    dayType: dayType,
    setDayType: setDayType,
    completedMeals: completedMeals,
    toggleMeal: toggleMeal,
    expandedMeal: expandedMeal,
    setExpandedMeal: setExpandedMeal,
    kcalDone: kcalDone
  }), tab === "peso" && React.createElement(PesoTab, {
    weightLog: weightLog,
    latestWeight: latestWeight,
    logWeight: logWeight,
    goals: goals
  }), tab === "training" && React.createElement(TrainingTab, {
    trainingDayId: trainingDayId,
    setTrainingDayId: setTrainingDayId,
    activeTraining: activeTraining,
    exerciseSets: exerciseSets,
    exerciseNotes: exerciseNotes,
    updateExSets: updateExSets,
    updateExNote: updateExNote,
    activeWorkout: activeWorkout,
    startWorkout: startWorkout,
    setWorkoutRest: setWorkoutRest,
    finishWorkout: finishWorkout
  }), tab === "storico" && React.createElement(StoricoTab, {
    workoutHistory: workoutHistory,
    weightLog: weightLog,
    onDeleteWorkout: onDeleteWorkout,
    onEditWorkout: onEditWorkout
  }), tab === "target" && React.createElement(ObiettiviTab, {
    goals: goals,
    setGoals: setGoals,
    weightLog: weightLog,
    workoutHistory: workoutHistory,
    foodLog: foodLog
  })), React.createElement("nav", {
    style: {
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: 430,
      background: "#0C0C14",
      borderTop: "1px solid ".concat(G.border),
      display: "flex",
      paddingBottom: "env(safe-area-inset-bottom,0px)",
      zIndex: 100
    }
  }, TABS.map(t => React.createElement("button", {
    key: t.id,
    className: "tn".concat(tab === t.id ? " on" : ""),
    onClick: () => setTab(t.id)
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, t.p), t.l))));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));