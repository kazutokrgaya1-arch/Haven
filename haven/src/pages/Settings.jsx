import { useState } from 'react'
import { Copy } from 'lucide-react'
import { useStore } from '../store.jsx'

export default function Settings() {
  const { state, setState, reset, notify } = useStore()
  const [confirming, setConfirming] = useState(false)
  const [exported, setExported] = useState('')

  const setGoal = (key, value, scale = 1) => {
    const n = Number(value)
    if (n > 0) setState((s) => ({ ...s, goals: { ...s.goals, [key]: n * scale } }))
  }

  const copy = async () => {
    const json = JSON.stringify(state, null, 2)
    try {
      await navigator.clipboard.writeText(json)
      notify('Your data was copied')
    } catch {
      setExported(json)
    }
  }

  return (
    <div className="stack narrow">
      <section className="card form">
        <header className="card-head"><h2>About you</h2></header>
        <label>What should Haven call you?<input id="name" className="input" maxLength={30} value={state.name} onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))} placeholder="Your name" /></label>
      </section>
      <section className="card form">
        <header className="card-head"><h2>Daily goals</h2></header>
        <p className="muted">Soft targets. Changes save as you type.</p>
        <label>Movement (minutes)<input id="goal-move" className="input" type="number" min="1" max="600" defaultValue={state.goals.move} onChange={(e) => setGoal('move', e.target.value)} /></label>
        <label>Water (litres)<input id="goal-water" className="input" type="number" min="0.25" max="8" step="0.25" defaultValue={state.goals.water / 1000} onChange={(e) => setGoal('water', e.target.value, 1000)} /></label>
        <label>Sleep (hours)<input id="goal-sleep" className="input" type="number" min="1" max="14" step="0.5" defaultValue={state.goals.sleep} onChange={(e) => setGoal('sleep', e.target.value)} /></label>
      </section>
      <section className="card form">
        <header className="card-head"><h2>Your data</h2></header>
        <p className="muted">Everything stays in this browser. Nothing is sent anywhere.</p>
        <div className="row">
          <button className="btn ghost" onClick={copy}><Copy size={15} /> Copy my data</button>
          {confirming ? (
            <>
              <button className="btn danger" onClick={() => { reset(); setConfirming(false); notify('Haven has been reset') }}>Yes, erase everything</button>
              <button className="btn ghost" onClick={() => setConfirming(false)}>Keep my data</button>
            </>
          ) : (
            <button className="btn ghost" onClick={() => setConfirming(true)}>Erase everything</button>
          )}
        </div>
        {exported && <textarea id="export" className="input" rows="8" readOnly value={exported} onFocus={(e) => e.target.select()} aria-label="Your data" />}
      </section>
    </div>
  )
}
