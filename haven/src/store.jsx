import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { dayKey } from './lib/date.js'

// All data lives in the browser for v1. To add a database later,
// replace load() and the save effect with API calls.
const KEY = 'haven:v1'

const initialState = () => ({
  name: '',
  goals: { move: 30, water: 2000, sleep: 8 },
  days: {},
  journal: [],
  moments: [],
  routines: [
    { id: 'r1', time: '07:00', title: 'Morning meditation', color: 'sage' },
    { id: 'r2', time: '12:30', title: 'Unhurried lunch', color: 'apricot' },
    { id: 'r3', time: '18:00', title: 'Evening walk', color: 'sky' },
    { id: 'r4', time: '21:30', title: 'Wind down for sleep', color: 'lilac' },
  ],
})

export const emptyDay = { mood: null, moodNote: '', move: 0, water: 0, meals: {}, sleep: null, mindful: 0, activities: [], done: {} }

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (saved && typeof saved === 'object') return { ...initialState(), ...saved }
  } catch {
    // Storage blocked or corrupted: start fresh
  }
  return initialState()
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [today, setToday] = useState(dayKey)
  const [toast, setToast] = useState(null)
  const timer = useRef()

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Keep working in memory
    }
  }, [state])

  // Roll over to a new day if the tab stays open past midnight
  useEffect(() => {
    const id = setInterval(() => setToday(dayKey()), 30_000)
    return () => clearInterval(id)
  }, [])

  const notify = useCallback((message, undo) => {
    clearTimeout(timer.current)
    setToast({ message, undo })
    timer.current = setTimeout(() => setToast(null), undo ? 6000 : 2600)
  }, [])

  const updateDay = useCallback((change, key = dayKey()) => {
    setState((s) => {
      const day = { ...emptyDay, ...s.days[key] }
      const patch = typeof change === 'function' ? change(day) : change
      return { ...s, days: { ...s.days, [key]: { ...day, ...patch } } }
    })
  }, [])

  const upsert = useCallback((list, item) => {
    setState((s) => {
      const exists = s[list].some((x) => x.id === item.id)
      return { ...s, [list]: exists ? s[list].map((x) => (x.id === item.id ? item : x)) : [...s[list], item] }
    })
  }, [])

  const remove = useCallback(
    (list, item, label) => {
      setState((s) => ({ ...s, [list]: s[list].filter((x) => x.id !== item.id) }))
      notify(`${label} removed`, () => upsert(list, item))
    },
    [notify, upsert],
  )

  const reset = useCallback(() => setState(initialState()), [])

  const value = {
    state,
    setState,
    today,
    day: { ...emptyDay, ...state.days[today] },
    updateDay,
    upsert,
    remove,
    reset,
    notify,
    toast,
    dismissToast: () => setToast(null),
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
