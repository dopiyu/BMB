// Exercise library, session templates, target suggestions and muscle coverage.

export const MUSCLES = {
  chest: { name: 'Chest', view: 'front' },
  shoulders: { name: 'Shoulders', view: 'front' },
  biceps: { name: 'Biceps', view: 'front' },
  forearms: { name: 'Forearms', view: 'front' },
  abs: { name: 'Abs', view: 'front' },
  obliques: { name: 'Obliques', view: 'front' },
  quads: { name: 'Quads', view: 'front' },
  traps: { name: 'Traps', view: 'back' },
  'rear-delts': { name: 'Rear shoulders', view: 'back' },
  lats: { name: 'Lats', view: 'back' },
  'mid-back': { name: 'Mid-back', view: 'back' },
  triceps: { name: 'Triceps', view: 'back' },
  'lower-back': { name: 'Lower back', view: 'back' },
  glutes: { name: 'Glutes', view: 'back' },
  hamstrings: { name: 'Hamstrings', view: 'back' },
  calves: { name: 'Calves', view: 'back' },
};

// kind: weight (kg × reps), bodyweight (reps), time (seconds)
// muscles: 2 = main target, 1 = helper
export const LIBRARY = [
  { name: 'Chest press', kind: 'weight', area: 'upper', step: 5, start: 20, muscles: { chest: 2, shoulders: 1, triceps: 1 } },
  { name: 'Seated cable row', kind: 'weight', area: 'upper', step: 5, start: 30, muscles: { 'mid-back': 2, lats: 1, 'rear-delts': 1, biceps: 1 } },
  { name: 'Shoulder press', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { shoulders: 2, triceps: 1, traps: 1 } },
  { name: 'Lat pulldown', kind: 'weight', area: 'upper', step: 5, start: 25, muscles: { lats: 2, biceps: 1, 'rear-delts': 1 } },
  { name: 'Bicep curls', kind: 'weight', area: 'upper', step: 2, start: 8, muscles: { biceps: 2, forearms: 1 } },
  { name: 'Tricep pushdown', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { triceps: 2 } },
  { name: 'Lateral raise', kind: 'weight', area: 'upper', step: 1, start: 4, muscles: { shoulders: 2, traps: 1 } },
  { name: 'Face pull', kind: 'weight', area: 'upper', step: 2.5, start: 10, muscles: { 'rear-delts': 2, 'mid-back': 1, traps: 1 } },
  { name: 'Pec fly', kind: 'weight', area: 'upper', step: 5, start: 20, muscles: { chest: 2, shoulders: 1 } },
  { name: 'Romanian deadlift', kind: 'weight', area: 'lower', step: 2, start: 8, muscles: { hamstrings: 2, glutes: 2, 'lower-back': 1 } },
  { name: 'Back extension (45°)', kind: 'bodyweight', area: 'lower', muscles: { 'lower-back': 2, glutes: 1, hamstrings: 1 } },
  { name: 'Angled leg press', kind: 'weight', area: 'lower', step: 10, start: 60, muscles: { quads: 2, glutes: 1 } },
  { name: 'Leg press', kind: 'weight', area: 'lower', step: 10, start: 60, muscles: { quads: 2, glutes: 1 } },
  { name: 'Leg extension', kind: 'weight', area: 'lower', step: 5, start: 25, muscles: { quads: 2 } },
  { name: 'Leg curl', kind: 'weight', area: 'lower', step: 5, start: 25, muscles: { hamstrings: 2 } },
  { name: 'Squats', kind: 'bodyweight', area: 'lower', muscles: { quads: 2, glutes: 2, 'lower-back': 1 } },
  { name: 'Hip thrust', kind: 'weight', area: 'lower', step: 10, start: 40, muscles: { glutes: 2, hamstrings: 1 } },
  { name: 'Calf raise', kind: 'weight', area: 'lower', step: 5, start: 30, muscles: { calves: 2 } },
  { name: 'Dumbbell bench press', kind: 'weight', area: 'upper', step: 2, start: 6, muscles: { chest: 2, shoulders: 1, triceps: 1 } },
  { name: 'Dumbbell row', kind: 'weight', area: 'upper', step: 2, start: 8, muscles: { 'mid-back': 2, lats: 1, biceps: 1 } },
  { name: 'Dumbbell shoulder press', kind: 'weight', area: 'upper', step: 1, start: 5, muscles: { shoulders: 2, triceps: 1 } },
  { name: 'Push-ups', kind: 'bodyweight', area: 'upper', muscles: { chest: 2, triceps: 1, shoulders: 1 } },
  { name: 'Superman hold', kind: 'time', area: 'upper', muscles: { 'lower-back': 2, 'mid-back': 1, glutes: 1 } },
  { name: 'Goblet squat', kind: 'weight', area: 'lower', step: 2, start: 8, muscles: { quads: 2, glutes: 1 } },
  { name: 'Lunges', kind: 'bodyweight', area: 'lower', muscles: { quads: 2, glutes: 2 } },
  { name: 'Glute bridge', kind: 'bodyweight', area: 'lower', muscles: { glutes: 2, hamstrings: 1 } },
  { name: 'Wall sit', kind: 'time', area: 'lower', muscles: { quads: 2 } },
  { name: 'Plank', kind: 'time', area: 'core', muscles: { abs: 2, obliques: 1, 'lower-back': 1 } },
  { name: 'Dead bug', kind: 'bodyweight', area: 'core', muscles: { abs: 2, obliques: 1 } },

  // Added Dec 2026: exercises most commonly done in Indian gyms.
  // Barbell weights are the total on the bar, including the bar. Dumbbell weights are per dumbbell.
  // Chest
  { name: 'Barbell bench press', kind: 'weight', area: 'upper', step: 2.5, start: 30, muscles: { chest: 2, shoulders: 1, triceps: 1 } },
  { name: 'Incline bench press', kind: 'weight', area: 'upper', step: 2.5, start: 25, muscles: { chest: 2, shoulders: 1, triceps: 1 } },
  { name: 'Decline bench press', kind: 'weight', area: 'upper', step: 2.5, start: 30, muscles: { chest: 2, triceps: 1 } },
  { name: 'Incline dumbbell press', kind: 'weight', area: 'upper', step: 2, start: 6, muscles: { chest: 2, shoulders: 1, triceps: 1 } },
  { name: 'Dumbbell fly', kind: 'weight', area: 'upper', step: 1, start: 4, muscles: { chest: 2, shoulders: 1 } },
  { name: 'Cable crossover', kind: 'weight', area: 'upper', step: 2.5, start: 10, muscles: { chest: 2, shoulders: 1 } },
  { name: 'Dips', kind: 'bodyweight', area: 'upper', muscles: { triceps: 2, chest: 1, shoulders: 1 } },
  // Back
  { name: 'Deadlift', kind: 'weight', area: 'lower', step: 5, start: 40, muscles: { hamstrings: 2, glutes: 2, 'lower-back': 2, traps: 1, forearms: 1 } },
  { name: 'Pull-ups', kind: 'bodyweight', area: 'upper', muscles: { lats: 2, biceps: 1, 'mid-back': 1 } },
  { name: 'Chin-ups', kind: 'bodyweight', area: 'upper', muscles: { lats: 2, biceps: 2 } },
  { name: 'Barbell row', kind: 'weight', area: 'upper', step: 2.5, start: 25, muscles: { 'mid-back': 2, lats: 1, biceps: 1, 'lower-back': 1 } },
  { name: 'T-bar row', kind: 'weight', area: 'upper', step: 5, start: 20, muscles: { 'mid-back': 2, lats: 1, biceps: 1 } },
  { name: 'Machine row', kind: 'weight', area: 'upper', step: 5, start: 25, muscles: { 'mid-back': 2, lats: 1, biceps: 1 } },
  { name: 'Straight-arm pulldown', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { lats: 2, triceps: 1 } },
  // Shoulders
  { name: 'Barbell overhead press', kind: 'weight', area: 'upper', step: 2.5, start: 20, muscles: { shoulders: 2, triceps: 1, traps: 1 } },
  { name: 'Arnold press', kind: 'weight', area: 'upper', step: 1, start: 5, muscles: { shoulders: 2, triceps: 1 } },
  { name: 'Front raise', kind: 'weight', area: 'upper', step: 1, start: 4, muscles: { shoulders: 2 } },
  { name: 'Upright row', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { shoulders: 2, traps: 2 } },
  { name: 'Rear delt fly', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { 'rear-delts': 2, 'mid-back': 1 } },
  { name: 'Shrugs', kind: 'weight', area: 'upper', step: 2.5, start: 20, muscles: { traps: 2, forearms: 1 } },
  // Arms
  { name: 'Barbell curl', kind: 'weight', area: 'upper', step: 2.5, start: 15, muscles: { biceps: 2, forearms: 1 } },
  { name: 'EZ bar curl', kind: 'weight', area: 'upper', step: 2.5, start: 12, muscles: { biceps: 2, forearms: 1 } },
  { name: 'Hammer curl', kind: 'weight', area: 'upper', step: 1, start: 6, muscles: { biceps: 2, forearms: 2 } },
  { name: 'Preacher curl', kind: 'weight', area: 'upper', step: 2.5, start: 10, muscles: { biceps: 2 } },
  { name: 'Concentration curl', kind: 'weight', area: 'upper', step: 1, start: 6, muscles: { biceps: 2 } },
  { name: 'Cable curl', kind: 'weight', area: 'upper', step: 2.5, start: 10, muscles: { biceps: 2, forearms: 1 } },
  { name: 'Skull crushers', kind: 'weight', area: 'upper', step: 2.5, start: 10, muscles: { triceps: 2 } },
  { name: 'Overhead tricep extension', kind: 'weight', area: 'upper', step: 2, start: 8, muscles: { triceps: 2 } },
  { name: 'Close-grip bench press', kind: 'weight', area: 'upper', step: 2.5, start: 25, muscles: { triceps: 2, chest: 1 } },
  { name: 'Bench dips', kind: 'bodyweight', area: 'upper', muscles: { triceps: 2, shoulders: 1 } },
  { name: 'Wrist curl', kind: 'weight', area: 'upper', step: 1, start: 5, muscles: { forearms: 2 } },
  // Legs
  { name: 'Barbell squat', kind: 'weight', area: 'lower', step: 5, start: 30, muscles: { quads: 2, glutes: 2, hamstrings: 1, 'lower-back': 1 } },
  { name: 'Smith machine squat', kind: 'weight', area: 'lower', step: 5, start: 20, muscles: { quads: 2, glutes: 1 } },
  { name: 'Hack squat', kind: 'weight', area: 'lower', step: 5, start: 20, muscles: { quads: 2, glutes: 1 } },
  { name: 'Bulgarian split squat', kind: 'bodyweight', area: 'lower', muscles: { quads: 2, glutes: 2 } },
  { name: 'Walking lunges', kind: 'bodyweight', area: 'lower', muscles: { quads: 2, glutes: 2, hamstrings: 1 } },
  { name: 'Step-ups', kind: 'bodyweight', area: 'lower', muscles: { quads: 2, glutes: 2 } },
  { name: 'Hip abduction machine', kind: 'weight', area: 'lower', step: 5, start: 25, muscles: { glutes: 2 } },
  { name: 'Hip adduction machine', kind: 'weight', area: 'lower', step: 5, start: 25, muscles: { quads: 1, glutes: 1 } },
  { name: 'Cable glute kickback', kind: 'weight', area: 'lower', step: 2.5, start: 5, muscles: { glutes: 2, hamstrings: 1 } },
  { name: 'Seated calf raise', kind: 'weight', area: 'lower', step: 5, start: 20, muscles: { calves: 2 } },
  { name: 'Kettlebell swing', kind: 'weight', area: 'lower', step: 2, start: 8, muscles: { glutes: 2, hamstrings: 2, 'lower-back': 1 } },
  // Core
  { name: 'Crunches', kind: 'bodyweight', area: 'core', muscles: { abs: 2 } },
  { name: 'Leg raises', kind: 'bodyweight', area: 'core', muscles: { abs: 2, obliques: 1 } },
  { name: 'Hanging leg raise', kind: 'bodyweight', area: 'core', muscles: { abs: 2, obliques: 1, forearms: 1 } },
  { name: 'Russian twist', kind: 'bodyweight', area: 'core', muscles: { obliques: 2, abs: 1 } },
  { name: 'Bicycle crunch', kind: 'bodyweight', area: 'core', muscles: { abs: 2, obliques: 2 } },
  { name: 'Cable crunch', kind: 'weight', area: 'core', step: 2.5, start: 20, muscles: { abs: 2 } },
  { name: 'Ab roller', kind: 'bodyweight', area: 'core', muscles: { abs: 2, 'lower-back': 1 } },
  { name: 'Side plank', kind: 'time', area: 'core', muscles: { obliques: 2, abs: 1 } },
  { name: 'Mountain climbers', kind: 'time', area: 'core', muscles: { abs: 2, shoulders: 1, quads: 1 } },
];

export const TEMPLATES = {
  upper: ['Chest press', 'Seated cable row', 'Shoulder press', 'Lat pulldown', 'Bicep curls', 'Plank'],
  lower: ['Romanian deadlift', 'Angled leg press', 'Leg extension', 'Leg curl', 'Plank'],
};

export const TYPE_LABEL = { upper: 'Upper body', lower: 'Lower body', full: 'Full body' };

const ALIASES = {
  'plank (seconds)': 'plank', 'body weight plank': 'plank', 'bodyweight plank': 'plank',
  'bicep curl': 'bicep curls', 'biceps curl': 'bicep curls', 'biceps curls': 'bicep curls', 'dumbbell curl': 'bicep curls',
  'lat pull down': 'lat pulldown', 'lat pull-down': 'lat pulldown', 'lat pulldowns': 'lat pulldown',
  'seated row': 'seated cable row', 'cable row': 'seated cable row', 'seated rows': 'seated cable row',
  'romanian dead lift': 'romanian deadlift', 'rdl': 'romanian deadlift',
  'back extension': 'back extension (45°)', '45° back extension': 'back extension (45°)', 'hyperextension': 'back extension (45°)',
  'squat': 'squats', 'bodyweight squats': 'squats', 'body weight squats': 'squats',
  'leg extensions': 'leg extension', 'leg curls': 'leg curl', 'chest presses': 'chest press',
  'bench press': 'barbell bench press', 'flat bench press': 'barbell bench press', 'flat bench': 'barbell bench press', 'bb bench press': 'barbell bench press',
  'incline bench': 'incline bench press', 'incline barbell press': 'incline bench press', 'decline bench': 'decline bench press',
  'incline db press': 'incline dumbbell press', 'incline dumbbell bench press': 'incline dumbbell press',
  'pec deck': 'pec fly', 'pec deck fly': 'pec fly', 'machine fly': 'pec fly', 'chest fly': 'pec fly', 'butterfly': 'pec fly',
  'dumbbell flyes': 'dumbbell fly', 'db fly': 'dumbbell fly', 'cable fly': 'cable crossover', 'cable crossovers': 'cable crossover',
  'dip': 'dips', 'chest dips': 'dips', 'tricep dips': 'dips', 'bench dip': 'bench dips',
  'deadlifts': 'deadlift', 'conventional deadlift': 'deadlift',
  'pull up': 'pull-ups', 'pullups': 'pull-ups', 'pull-up': 'pull-ups', 'chin up': 'chin-ups', 'chinups': 'chin-ups', 'chin-up': 'chin-ups',
  'bent over row': 'barbell row', 'bent-over row': 'barbell row', 'barbell rows': 'barbell row', 't bar row': 't-bar row',
  'military press': 'barbell overhead press', 'overhead press': 'barbell overhead press', 'ohp': 'barbell overhead press',
  'front raises': 'front raise', 'lateral raises': 'lateral raise', 'side raises': 'lateral raise', 'side lateral raise': 'lateral raise',
  'reverse pec deck': 'rear delt fly', 'reverse fly': 'rear delt fly', 'rear delt flyes': 'rear delt fly',
  'shrug': 'shrugs', 'dumbbell shrugs': 'shrugs', 'barbell shrugs': 'shrugs',
  'barbell curls': 'barbell curl', 'ez curl': 'ez bar curl', 'ez-bar curl': 'ez bar curl', 'hammer curls': 'hammer curl', 'preacher curls': 'preacher curl',
  'skull crusher': 'skull crushers', 'skullcrushers': 'skull crushers', 'lying tricep extension': 'skull crushers',
  'overhead extension': 'overhead tricep extension', 'tricep extension': 'overhead tricep extension', 'rope pushdown': 'tricep pushdown', 'tricep pushdowns': 'tricep pushdown',
  'back squat': 'barbell squat', 'barbell squats': 'barbell squat', 'smith squat': 'smith machine squat', 'hack squats': 'hack squat',
  'split squat': 'bulgarian split squat', 'bulgarian split squats': 'bulgarian split squat', 'walking lunge': 'walking lunges', 'step up': 'step-ups', 'step ups': 'step-ups',
  'abductor': 'hip abduction machine', 'hip abduction': 'hip abduction machine', 'adductor': 'hip adduction machine', 'hip adduction': 'hip adduction machine',
  'glute kickback': 'cable glute kickback', 'calf raises': 'calf raise', 'standing calf raise': 'calf raise', 'seated calf raises': 'seated calf raise',
  'crunch': 'crunches', 'leg raise': 'leg raises', 'lying leg raise': 'leg raises', 'hanging leg raises': 'hanging leg raise',
  'russian twists': 'russian twist', 'bicycle crunches': 'bicycle crunch', 'ab wheel': 'ab roller', 'ab wheel rollout': 'ab roller',
};

export const canon = (n) => {
  const k = String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return ALIASES[k] || k;
};
// Exercises a person added themselves. Kept in their own profile, so only they see them.
let USER_EX = [];
export function setUserExercises(list) {
  USER_EX = (Array.isArray(list) ? list : []).filter((e) => e && e.name).map((e) => {
    const muscles = guessMuscles(e.name);
    const m = Object.keys(muscles);
    const area = !m.length ? 'other' : m.some((x) => ['abs', 'obliques'].includes(x)) ? 'core'
      : m.some((x) => ['quads', 'hamstrings', 'glutes', 'calves'].includes(x)) ? 'lower' : 'upper';
    return { name: e.name, kind: e.kind || 'weight', area, muscles, custom: true };
  });
}
export const userExercises = () => USER_EX;
export const findEx = (n) => {
  const k = canon(n);
  return LIBRARY.find((e) => e.name.toLowerCase() === k) || USER_EX.find((e) => e.name.toLowerCase() === k) || null;
};

function guessMuscles(name) {
  const n = canon(name);
  if (/calf|calves/.test(n)) return { calves: 2 };
  if (/plank|crunch|abs?\b|sit ?up|leg raise|twist|core|hollow/.test(n)) return { abs: 2, obliques: 1 };
  if (/leg curl|hamstring/.test(n)) return { hamstrings: 2 };
  if (/deadlift|good morning|extension \(|hyperext/.test(n)) return { hamstrings: 2, glutes: 1, 'lower-back': 1 };
  if (/leg press|squat|lunge|leg extension|step ?up/.test(n)) return { quads: 2, glutes: 1 };
  if (/glute|hip thrust|bridge/.test(n)) return { glutes: 2 };
  if (/rear delt|face pull|reverse fly/.test(n)) return { 'rear-delts': 2 };
  if (/shoulder|overhead|lateral|military|arnold/.test(n)) return { shoulders: 2, triceps: 1 };
  if (/shrug|trap/.test(n)) return { traps: 2 };
  if (/\brow/.test(n)) return { 'mid-back': 2, lats: 1, biceps: 1 };
  if (/pull ?down|pull ?up|chin ?up|\blats?\b/.test(n)) return { lats: 2, biceps: 1 };
  if (/tricep|push ?down|dips?|skull/.test(n)) return { triceps: 2 };
  if (/curl/.test(n)) return { biceps: 2, forearms: 1 };
  if (/chest|bench|push ?up|fly|pec/.test(n)) return { chest: 2, triceps: 1 };
  return {};
}

export const musclesOf = (name) => findEx(name)?.muscles || guessMuscles(name);

export function kindOf(name, sets) {
  const d = findEx(name);
  if (d) return d.kind;
  if (sets && sets.some((s) => s.secs != null)) return 'time';
  if (sets && sets.length && sets.every((s) => s.kg == null)) return 'bodyweight';
  return 'weight';
}

function areaOf(name) {
  const d = findEx(name);
  if (d) return d.area;
  const m = Object.keys(guessMuscles(name));
  if (!m.length) return 'other';
  if (m.some((x) => ['abs', 'obliques'].includes(x))) return 'core';
  return m.some((x) => ['quads', 'hamstrings', 'glutes', 'calves'].includes(x)) ? 'lower' : 'upper';
}

export function classify(session) {
  let up = 0, lo = 0;
  (session.exercises || []).forEach((e) => {
    const a = areaOf(e.name);
    if (a === 'upper') up++;
    if (a === 'lower') lo++;
  });
  if (up >= 2 && lo >= 2) return 'full';
  return lo > up ? 'lower' : 'upper';
}
export const typeOf = (s) => s.type || classify(s);

export function nextType(sessions) {
  const last = [...sessions].sort((a, b) => b.date.localeCompare(a.date))[0];
  if (!last) return 'upper';
  const t = typeOf(last);
  return t === 'upper' ? 'lower' : 'upper';
}

export const fmtKg = (k) => (k == null ? '' : String(Math.round(k * 100) / 100));
export const secsOf = (s) => s.secs ?? s.reps ?? 0;

export function setText(s, kind) {
  if (kind === 'time') return `${secsOf(s)}s`;
  if (kind === 'bodyweight' || s.kg == null) return `BW × ${s.reps}`;
  return `${fmtKg(s.kg)} × ${s.reps}`;
}

export function volumeOf(session) {
  return (session.exercises || []).reduce((t, e) =>
    t + (e.sets || []).reduce((u, s) => u + (s.kg || 0) * (s.reps || 0), 0), 0);
}
export const setCount = (session) => (session.exercises || []).reduce((t, e) => t + (e.sets || []).length, 0);

export function historyOf(name, sessions, beforeDate) {
  const k = canon(name);
  return sessions
    .filter((s) => s.date < beforeDate)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((s) => ({ date: s.date, ex: (s.exercises || []).find((e) => canon(e.name) === k) }))
    .filter((x) => x.ex && x.ex.sets && x.ex.sets.length);
}

const REP_TARGET = 10;
const roundTo = (v, step) => Math.max(step, Math.round(v / step) * step);

// Returns { kind, last, note, sets:[...] } with one target per set.
export function suggestFor(name, sessions, date) {
  const def = findEx(name);
  const h = historyOf(name, sessions, date);
  const kind = def ? def.kind : kindOf(name, h[0]?.ex.sets);
  const three = (s) => [0, 1, 2].map(() => ({ ...s }));

  if (!h.length) {
    if (kind === 'time') return { kind, last: null, note: 'First time. Hold with a flat back.', sets: three({ secs: 20 }) };
    if (kind === 'bodyweight') return { kind, last: null, note: 'First time. Slow and controlled.', sets: three({ reps: 8 }) };
    return { kind, last: null, note: 'First time. Start light and learn the movement.', sets: three({ kg: def?.start ?? null, reps: REP_TARGET }) };
  }

  const last = h[0];
  const ls = last.ex.sets;

  if (kind === 'time') {
    const t = ls.map(secsOf);
    const max = Math.max(...t), min = Math.min(...t);
    if (min >= max) return { kind, last, note: 'Held every set last time. Add 5 seconds.', sets: three({ secs: max + 5 }) };
    return { kind, last, note: 'Hold your best time on every set.', sets: three({ secs: max }) };
  }

  if (kind === 'bodyweight') {
    const r = ls.map((s) => s.reps || 0);
    const max = Math.max(...r), min = Math.min(...r);
    if (min >= max) return { kind, last, note: 'Matched every set. Add 1 rep.', sets: three({ reps: Math.min(max + 1, 15) }) };
    return { kind, last, note: 'Match your best set on every set.', sets: three({ reps: max }) };
  }

  const step = def?.step ?? 2.5;
  const top = Math.max(...ls.map((s) => s.kg || 0));
  const atTop = ls.filter((s) => (s.kg || 0) === top);
  const allAtTop = atTop.length === ls.length;

  if (h.length >= 3) {
    const recent = h.slice(0, 3);
    const tops = recent.map((o) => Math.max(...o.ex.sets.map((s) => s.kg || 0)));
    const repsAtTop = recent.map((o) => o.ex.sets.filter((s) => (s.kg || 0) === top).reduce((t, s) => t + (s.reps || 0), 0));
    const sameWeight = tops.every((t) => t === top);
    const neverAll10 = recent.every((o) => !o.ex.sets.every((s) => (s.kg || 0) === top && s.reps >= REP_TARGET));
    if (sameWeight && neverAll10 && repsAtTop[0] <= repsAtTop[2]) {
      const kg = roundTo(top * 0.9, step);
      return { kind, last, note: `Stuck at ${fmtKg(top)} kg for 3 sessions. Drop to ${fmtKg(kg)} kg and build back up.`, sets: three({ kg, reps: REP_TARGET }), reset: true };
    }
  }

  if (allAtTop && ls.every((s) => s.reps >= REP_TARGET)) {
    return { kind, last, note: `10 reps on every set last time. Add ${fmtKg(step)} kg.`, sets: three({ kg: top + step, reps: 8 }), up: true };
  }
  if (!allAtTop && (atTop[atTop.length - 1]?.reps || 0) >= REP_TARGET) {
    return { kind, last, note: 'Top set hit 10. Now do every set at that weight.', sets: three({ kg: top, reps: REP_TARGET }) };
  }
  return { kind, last, note: 'Same weight. Aim for 10 reps on every set.', sets: three({ kg: top, reps: REP_TARGET }) };
}

// Weighted set count per muscle: main target = 1 per set, helper = 0.5 per set.
export function coverage(sessions) {
  const out = {};
  Object.keys(MUSCLES).forEach((m) => (out[m] = { v: 0, ex: new Set() }));
  sessions.forEach((s) => (s.exercises || []).forEach((e) => {
    const n = (e.sets || []).length;
    Object.entries(musclesOf(e.name)).forEach(([m, w]) => {
      if (!out[m]) return;
      out[m].v += n * (w === 2 ? 1 : 0.5);
      out[m].ex.add(findEx(e.name)?.name || e.name);
    });
  }));
  return out;
}

/* ---------- plans ---------- */

export const DEFAULT_PLAN = {
  source: 'default', split: 'upperlower',
  workouts: [
    { id: 'upper', name: 'Upper body', exercises: TEMPLATES.upper },
    { id: 'lower', name: 'Lower body', exercises: TEMPLATES.lower },
  ],
};

// Exercise slots per training place. The first exercise in a slot that the
// person can safely do is used.
const POOLS = {
  gym: {
    push: ['Chest press', 'Dumbbell bench press', 'Push-ups'],
    pull: ['Seated cable row', 'Dumbbell row'],
    vpull: ['Lat pulldown', 'Seated cable row'],
    shoulder: ['Shoulder press', 'Lateral raise'],
    push2: ['Pec fly', 'Dumbbell bench press', 'Push-ups'],
    rear: ['Face pull', 'Lateral raise'],
    knee: ['Angled leg press', 'Goblet squat', 'Leg extension'],
    knee2: ['Leg extension', 'Angled leg press'],
    hinge: ['Romanian deadlift', 'Hip thrust', 'Glute bridge'],
    ham: ['Leg curl', 'Glute bridge'],
    arms: ['Bicep curls'],
    arms2: ['Tricep pushdown'],
    core: ['Plank'],
    core2: ['Dead bug', 'Plank'],
    calf: ['Calf raise'],
    // Extra slots, used only for workouts of 90 minutes or more.
    incline: ['Incline dumbbell press', 'Incline bench press'],
    lateral: ['Lateral raise', 'Front raise'],
    tri2: ['Overhead tricep extension', 'Skull crushers', 'Bench dips'],
    chest3: ['Cable crossover', 'Pec fly'],
    row2: ['Machine row', 'Dumbbell row', 'Barbell row'],
    curl2: ['Hammer curl', 'Preacher curl'],
    shrug: ['Shrugs'],
    lats2: ['Straight-arm pulldown', 'Lat pulldown'],
    glute2: ['Hip abduction machine', 'Hip thrust', 'Glute bridge'],
    quad3: ['Hack squat', 'Bulgarian split squat', 'Walking lunges'],
    calf2: ['Seated calf raise', 'Calf raise'],
    core3: ['Crunches', 'Leg raises', 'Russian twist'],
  },
  home: {
    push: ['Dumbbell bench press', 'Push-ups'],
    pull: ['Dumbbell row'],
    vpull: ['Dumbbell row'],
    shoulder: ['Dumbbell shoulder press', 'Lateral raise'],
    push2: ['Push-ups', 'Dumbbell bench press'],
    rear: ['Lateral raise', 'Dumbbell row'],
    knee: ['Goblet squat', 'Squats'],
    knee2: ['Lunges', 'Squats'],
    hinge: ['Romanian deadlift', 'Glute bridge'],
    ham: ['Glute bridge'],
    arms: ['Bicep curls'],
    arms2: ['Push-ups'],
    core: ['Plank'],
    core2: ['Dead bug', 'Plank'],
    calf: ['Calf raise'],
    incline: ['Incline dumbbell press', 'Push-ups'],
    lateral: ['Lateral raise', 'Front raise'],
    tri2: ['Overhead tricep extension', 'Bench dips'],
    chest3: ['Dumbbell fly'],
    row2: ['Dumbbell row'],
    curl2: ['Hammer curl', 'Concentration curl'],
    shrug: ['Shrugs'],
    lats2: [],
    glute2: ['Glute bridge'],
    quad3: ['Bulgarian split squat', 'Step-ups', 'Walking lunges'],
    calf2: ['Calf raise'],
    core3: ['Crunches', 'Leg raises', 'Russian twist'],
  },
  bodyweight: {
    push: ['Push-ups'],
    pull: ['Superman hold'],
    vpull: ['Superman hold'],
    shoulder: ['Push-ups'],
    push2: ['Push-ups'],
    rear: ['Side plank', 'Superman hold'],
    knee: ['Squats'],
    knee2: ['Lunges', 'Wall sit'],
    hinge: ['Glute bridge'],
    ham: ['Glute bridge'],
    arms: ['Mountain climbers'],
    arms2: ['Bench dips'],
    core: ['Plank'],
    core2: ['Dead bug', 'Plank'],
    calf: ['Wall sit'],
    incline: [],
    lateral: [],
    tri2: ['Bench dips'],
    chest3: [],
    row2: [],
    curl2: ['Bicycle crunch'],
    shrug: [],
    lats2: ['Russian twist'],
    glute2: ['Glute bridge'],
    quad3: ['Bulgarian split squat', 'Step-ups', 'Walking lunges'],
    calf2: [],
    core3: ['Crunches', 'Leg raises', 'Side plank', 'Mountain climbers'],
  },
};

// Exercises left out of the plan for each "go easy on" answer. The person can still add them by hand.
const AVOID = {
  knees: ['Squats', 'Lunges', 'Goblet squat', 'Leg extension', 'Wall sit', 'Barbell squat', 'Smith machine squat', 'Hack squat', 'Bulgarian split squat', 'Walking lunges', 'Step-ups'],
  'lower-back': ['Romanian deadlift', 'Back extension (45°)', 'Superman hold', 'Squats', 'Goblet squat', 'Deadlift', 'Barbell squat', 'Barbell row', 'T-bar row', 'Kettlebell swing', 'Ab roller'],
  shoulders: ['Shoulder press', 'Dumbbell shoulder press', 'Lateral raise', 'Barbell overhead press', 'Arnold press', 'Upright row', 'Dips', 'Front raise'],
  'upper-back': ['Barbell row', 'T-bar row', 'Shrugs', 'Upright row', 'Deadlift'],
  neck: ['Shrugs', 'Upright row', 'Barbell overhead press', 'Crunches', 'Bicycle crunch'],
  elbows: ['Skull crushers', 'Overhead tricep extension', 'Close-grip bench press', 'Dips', 'Bench dips', 'Preacher curl', 'Chin-ups'],
  wrists: ['Push-ups', 'Barbell bench press', 'Close-grip bench press', 'Barbell curl', 'Skull crushers', 'Dips', 'Bench dips', 'Mountain climbers', 'Wrist curl'],
  hips: ['Barbell squat', 'Deadlift', 'Bulgarian split squat', 'Lunges', 'Walking lunges', 'Hip adduction machine', 'Kettlebell swing'],
  ankles: ['Lunges', 'Walking lunges', 'Bulgarian split squat', 'Step-ups', 'Calf raise', 'Seated calf raise', 'Squats', 'Goblet squat', 'Mountain climbers'],
};

// People can type their own "go easy on" notes. Where a note names a body part we know, use that list too.
const LIMIT_WORDS = [
  [/knee|acl|meniscus|patella/i, 'knees'],
  [/lower back|low back|lumbar|disc|slip|sciatica|spine/i, 'lower-back'],
  [/upper back|thoracic/i, 'upper-back'],
  [/shoulder|rotator|frozen/i, 'shoulders'],
  [/neck|cervical/i, 'neck'],
  [/elbow|tennis|golfer/i, 'elbows'],
  [/wrist|carpal/i, 'wrists'],
  [/\bhips?\b|groin/i, 'hips'],
  [/ankle|achilles|heel|plantar/i, 'ankles'],
];
export const limitsFromNotes = (notes = []) => [...new Set(notes.flatMap((t) => LIMIT_WORDS.filter(([re]) => re.test(t)).map(([, k]) => k)))];

export const PLAN_VERSION = 2;

// 2 days a week: Upper / Lower. 3 or more (up to 7): Push / Pull / Lower body, repeated in rotation.
// Slots after the first six or seven are only reached by longer workouts (90 minutes and up).
const LAYOUTS = {
  upperlower: [
    { id: 'upper', name: 'Upper body', slots: ['push', 'pull', 'shoulder', 'vpull', 'arms', 'arms2', 'core', 'incline', 'rear', 'curl2', 'tri2', 'lateral'] },
    { id: 'lower', name: 'Lower body', slots: ['knee', 'hinge', 'knee2', 'ham', 'calf', 'core2', 'glute2', 'quad3', 'calf2', 'core3'] },
  ],
  ppl: [
    { id: 'push', name: 'Push', slots: ['push', 'shoulder', 'push2', 'arms2', 'core', 'incline', 'lateral', 'tri2', 'chest3', 'core3'] },
    { id: 'pull', name: 'Pull', slots: ['vpull', 'pull', 'rear', 'arms', 'core2', 'row2', 'curl2', 'lats2', 'shrug', 'core3'] },
    { id: 'lower', name: 'Lower body', slots: ['knee', 'hinge', 'knee2', 'ham', 'calf', 'core', 'glute2', 'quad3', 'calf2', 'core3'] },
  ],
};
// Exercises per workout by length in minutes. Longer sessions get more exercises (and the coach can add sets).
const PER_LENGTH = { 30: 4, 45: 5, 60: 6, 90: 7, 120: 8, 150: 9, 180: 10 };

// answers: { goal, experience, days, place, length, limits: [] }
export function buildPlan(a = {}) {
  const days = Number(a.days) || 3;
  const split = days <= 2 ? 'upperlower' : 'ppl';
  const pool = POOLS[a.place] || POOLS.gym;
  const limits = [...(a.limits || []), ...limitsFromNotes(a.limitsCustom || [])];
  const banned = new Set(limits.flatMap((l) => AVOID[l] || []));
  const per = PER_LENGTH[Number(a.length)] || 5;
  const workouts = LAYOUTS[split].map((w) => {
    const picked = [];
    for (const slot of w.slots) {
      const ex = (pool[slot] || []).find((n) => !banned.has(n) && !picked.includes(n));
      if (ex) picked.push(ex);
      if (picked.length >= per) break;
    }
    return { id: w.id, name: w.name, exercises: picked };
  });
  return { source: 'onboarding', version: PLAN_VERSION, split, days, workouts };
}

// Starting values for an exercise someone has never logged.
export function starterFor(name) {
  const def = findEx(name);
  const kind = def ? def.kind : 'weight';
  const three = (x) => [0, 1, 2].map(() => ({ ...x }));
  if (kind === 'time') return { kind, sets: three({ secs: 20 }) };
  if (kind === 'bodyweight') return { kind, sets: three({ kg: null, reps: 8 }) };
  const step = def?.step ?? 2.5;
  const kg = def?.start ? Math.max(step, Math.round((def.start * 0.75) / step) * step) : 5;
  return { kind, sets: three({ kg, reps: 10 }) };
}

export function workoutMuscles(w) {
  const m = {};
  (w.exercises || []).forEach((n) => Object.entries(musclesOf(n)).forEach(([k, v]) => { if (v === 2) m[k] = 1; }));
  return Object.keys(m).map((k) => MUSCLES[k].name);
}

// Next workout in rotation, based on the last completed session.
export function nextWorkoutId(plan, sessions) {
  const ids = plan.workouts.map((w) => w.id);
  const done = sessions.filter((s) => s.status !== 'in-progress').sort((a, b) => b.date.localeCompare(a.date));
  const last = done[0];
  if (!last) return ids[0];
  let lastId = last.workoutId;
  if (!ids.includes(lastId)) {
    const t = typeOf(last);
    if (ids.includes(t)) lastId = t;
    else if (plan.split === 'ppl' && t === 'upper') {
      // Older sessions were tagged "upper": call it Push or Pull by which muscles led.
      let push = 0, pull = 0;
      (last.exercises || []).forEach((e) => Object.entries(musclesOf(e.name)).forEach(([m, w]) => {
        if (w !== 2) return;
        if (['chest', 'shoulders', 'triceps'].includes(m)) push++;
        if (['lats', 'mid-back', 'biceps', 'rear-delts'].includes(m)) pull++;
      }));
      lastId = push >= pull ? 'push' : 'pull';
    } else lastId = null;
  }
  const i = ids.indexOf(lastId);
  return i < 0 ? ids[0] : ids[(i + 1) % ids.length];
}

/* ---------- safety caps for AI recommendations ---------- */
const clampN = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Keeps AI suggestions to small, safe steps for first-timers.
export function clampRec(name, rec, sessions, date) {
  const def = findEx(name);
  const h = historyOf(name, sessions, date);
  const kind = def ? def.kind : kindOf(name, h[0]?.ex.sets);
  const last = h[0]?.ex.sets || [];
  let sets = (Array.isArray(rec.sets) ? rec.sets : []).slice(0, 5);
  if (!sets.length) return null;
  let capped = false;
  sets = sets.map((s) => {
    if (kind === 'time') {
      const best = Math.max(0, ...last.map(secsOf));
      const max = best ? Math.min(120, best + 10) : 45;
      let secs = Math.round(Number(s.secs ?? s.reps) || 0);
      if (secs > max) { secs = max; capped = true; }
      return { secs: clampN(secs || 20, 5, 120) };
    }
    if (kind === 'bodyweight') {
      const best = Math.max(0, ...last.map((x) => x.reps || 0));
      const max = best ? Math.min(30, best + 3) : 12;
      let reps = Math.round(Number(s.reps) || 0);
      if (reps > max) { reps = max; capped = true; }
      return { kg: null, reps: clampN(reps || 8, 1, 30) };
    }
    const step = def?.step ?? 2.5;
    const top = Math.max(0, ...last.map((x) => x.kg || 0));
    // At most one machine step or 10%, whichever is bigger. Machines differ (39, 44, 52 kg…),
    // so the value is not snapped to a step grid, only to the nearest 0.5 kg.
    const max = top ? Math.max(top + step, top * 1.1) : (def?.start ? def.start * 1.5 : 20);
    let kg = Number(s.kg);
    if (!Number.isFinite(kg) || kg <= 0) kg = top || def?.start || null;
    if (kg != null && kg > max) { kg = max; capped = true; }
    if (kg != null) kg = Math.floor(kg * 2) / 2;
    let reps = Math.round(Number(s.reps) || 10);
    return { kg, reps: clampN(reps, 1, 20) };
  });
  return { kind, sets, note: String(rec.note || '').slice(0, 160), capped };
}
