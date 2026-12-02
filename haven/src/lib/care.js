import { dayKey } from './date.js'
import { emptyDay } from '../store.jsx'

// The gentle things Haven counts. Doing any amount counts: there is no failing.
export function careFor(state, key) {
  const day = { ...emptyDay, ...state.days[key] }
  const wrote =
    state.journal.some((e) => dayKey(new Date(e.created)) === key) || state.moments.some((m) => m.date === key)
  return [
    { id: 'mood', label: 'Checked in with your mood', done: !!day.mood },
    { id: 'move', label: 'Moved your body', done: day.move > 0 },
    { id: 'water', label: 'Drank some water', done: day.water > 0 },
    { id: 'food', label: 'Ate a meal', done: Object.values(day.meals).some(Boolean) },
    { id: 'sleep', label: 'Noted your sleep', done: day.sleep != null },
    { id: 'calm', label: 'Took a mindful moment', done: day.mindful > 0 || day.activities.length > 0 },
    { id: 'write', label: 'Wrote something down', done: wrote },
  ]
}

export const careCount = (state, key) => careFor(state, key).filter((c) => c.done).length
