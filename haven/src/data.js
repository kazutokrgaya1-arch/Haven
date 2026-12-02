export const MOODS = [
  { id: 'great', label: 'Bright', face: 5, color: '#e2a93b' },
  { id: 'good', label: 'Good', face: 4, color: '#6f9a6a' },
  { id: 'okay', label: 'Okay', face: 3, color: '#5f93ad' },
  { id: 'low', label: 'Low', face: 2, color: '#8a7bb5' },
  { id: 'rough', label: 'Heavy', face: 1, color: '#bd7468' },
]

export const REMINDERS = [
  'A calmer mind begins with one slow breath.',
  'You are allowed to go at your own pace.',
  'Rest is part of the day, not a reward for finishing it.',
  'Small kindnesses to yourself still count.',
  'You can begin again at any hour.',
  'Nothing needs solving in this exact moment.',
]

export const ACTIVITIES = [
  {
    id: 'yoga', title: 'Gentle yoga', detail: '10 min, loosen up', art: 'yoga', moods: ['good', 'okay', 'great'],
    steps: ['Sit tall and take five slow breaths.', 'Cat and cow on hands and knees for one minute.', 'Child’s pose. Let your shoulders drop.', 'Low lunge on each side, only as deep as feels easy.', 'Seated forward fold with soft knees.', 'Lie on your back and rest for two minutes.'],
  },
  {
    id: 'recipe', title: 'Ginger vegetable soup', detail: 'Warm and simple', art: 'bowl', moods: ['low', 'rough', 'okay'],
    steps: ['Soften sliced onion, garlic and ginger in a little oil.', 'Add chopped carrot, squash or whatever vegetables you have.', 'Pour in about 4 cups of water or stock.', 'Simmer for 15 to 20 minutes until tender.', 'Stir in leafy greens, season, and eat slowly.'],
  },
  {
    id: 'mindful', title: 'Notice five things', detail: '3 min grounding', art: 'forest', moods: ['rough', 'low', 'okay'],
    steps: ['Name five things you can see.', 'Four things you can feel.', 'Three things you can hear.', 'Two things you can smell.', 'One thing you can taste.'],
  },
  {
    id: 'music', title: 'Rain and soft chords', detail: 'Ambient sound', art: 'rain', moods: ['rough', 'low', 'okay', 'good'], sound: true,
    steps: ['Press play, get comfortable, and let the sound sit in the background.'],
  },
  {
    id: 'selfcare', title: 'A small reset', detail: 'Self-care, 5 min', art: 'tea', moods: ['low', 'rough', 'great'],
    steps: ['Make a warm drink.', 'Wash your face with comfortable water.', 'Open a window for a little fresh air.', 'Put one thing back where it belongs.'],
  },
  {
    id: 'relax', title: 'Slow evening wind-down', detail: 'Before bed', art: 'night', moods: ['good', 'great', 'okay'],
    steps: ['Dim the lights.', 'Put your phone out of reach.', 'Stretch your neck and shoulders.', 'Think of one thing that went gently today.'],
  },
]
