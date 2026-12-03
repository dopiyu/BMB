// Onboarding questionnaire. Edit QUESTIONS to change what new users are asked.
// Each answer is saved under profile.onboarding.answers[id] and sent to the AI Coach.
// buildPlan() in program.js reads: goal, experience, days, place, length, limits.

// Raise this when the questions or options change in a way existing users should see.
// v2 (Dec 2026): 6-7 days, up to 3 hours, more 'go easy on' options, bigger library.
export const ONBOARDING_VERSION = 2;

export const QUESTIONS = [
  {
    id: 'goal', type: 'single', title: 'What do you want from the gym?',
    help: 'Pick the one that matters most right now.',
    options: [
      { value: 'consistency', label: 'Build a habit', sub: 'Show up regularly and feel better' },
      { value: 'fat-loss', label: 'Lose fat', sub: 'Get leaner and lighter' },
      { value: 'muscle', label: 'Build muscle', sub: 'Look stronger and fuller' },
      { value: 'strength', label: 'Get stronger', sub: 'Lift more over time' },
    ],
  },
  {
    id: 'experience', type: 'single', title: 'How much have you trained before?',
    options: [
      { value: 'new', label: 'Never, or not in years', sub: 'Brand new to the gym' },
      { value: 'some', label: 'A little', sub: 'Under 6 months, on and off' },
      { value: 'regular', label: 'Regularly', sub: '6 months or more' },
    ],
  },
  {
    id: 'days', type: 'single', title: 'How many days a week can you train?',
    help: 'Be realistic. Showing up 3 days every week beats 5 days for one week.',
    options: [
      { value: '2', label: '2 days' },
      { value: '3', label: '3 days' },
      { value: '4', label: '4 days' },
      { value: '5', label: '5 days' },
      { value: '6', label: '6 days' },
      { value: '7', label: '7 days', sub: 'Keep at least one of these light, like a walk or stretching' },
    ],
  },
  {
    id: 'place', type: 'single', title: 'Where will you train?',
    options: [
      { value: 'gym', label: 'Gym', sub: 'Machines and cables' },
      { value: 'home', label: 'Home with dumbbells' },
      { value: 'bodyweight', label: 'Anywhere, no equipment' },
    ],
  },
  {
    id: 'length', type: 'single', title: 'How long can each workout be?',
    options: [
      { value: '30', label: '30 minutes' },
      { value: '45', label: '45 minutes' },
      { value: '60', label: '60 minutes' },
      { value: '90', label: '90 minutes' },
      { value: '120', label: '2 hours' },
      { value: '150', label: '2.5 hours' },
      { value: '180', label: '3 hours' },
    ],
  },
  {
    id: 'limits', type: 'multi', optional: true, sensitive: true, custom: 'limitsCustom',
    title: 'Anything we should go easy on?',
    help: 'Optional. Used only to keep your plan safe, and you can change it any time. If something hurts, check with a doctor or physio first.',
    customLabel: 'Something else? Add it',
    customPlaceholder: 'e.g. tennis elbow, old ankle sprain',
    options: [
      { value: 'knees', label: 'Knees' },
      { value: 'lower-back', label: 'Lower back' },
      { value: 'shoulders', label: 'Shoulders' },
      { value: 'upper-back', label: 'Upper back' },
      { value: 'neck', label: 'Neck' },
      { value: 'elbows', label: 'Elbows' },
      { value: 'wrists', label: 'Wrists' },
      { value: 'hips', label: 'Hips' },
      { value: 'ankles', label: 'Ankles' },
    ],
  },
];

// Label plus anything the person typed themselves (saved only in their own profile).
export const answerText = (q, answers = {}) => {
  const own = q.custom ? (answers[q.custom] || []) : [];
  const picked = q.type === 'multi' ? (answers[q.id] || []).map((x) => answerLabel(q, x)) : [answerLabel(q, answers[q.id])];
  const all = [...picked.filter(Boolean), ...own];
  return q.type === 'multi' ? (all.length ? all.join(', ') : 'Nothing') : all.join(', ');
};

export const answerLabel = (q, v) => {
  if (Array.isArray(v)) return v.length ? v.map((x) => answerLabel(q, x)).join(', ') : 'Nothing';
  return q.options.find((o) => o.value === v)?.label || '';
};
