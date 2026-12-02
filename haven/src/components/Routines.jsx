import { useState } from 'react'
import { Check, Pencil, Plus, Trash2 } from 'lucide-react'
import { uid, useStore } from '../store.jsx'
import { formatTime } from '../lib/date.js'
import Modal from './Modal.jsx'

const COLORS = ['sage', 'apricot', 'sky', 'lilac']

function RoutineForm({ routine, onClose }) {
  const { upsert, remove } = useStore()
  const [form, setForm] = useState(routine || { time: '08:00', title: '', color: 'sage' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    upsert('routines', { ...form, id: form.id || uid(), title: form.title.trim() })
    onClose()
  }

  return (
    <Modal title={routine ? 'Edit routine' : 'New routine'} onClose={onClose}>
      <form className="form" onSubmit={save}>
        <label>Name<input id="routine-name" className="input" required maxLength={60} value={form.title} onChange={set('title')} placeholder="Water the plants" autoFocus /></label>
        <label>Time<input id="routine-time" className="input" type="time" required value={form.time} onChange={set('time')} /></label>
        <div className="choices" role="group" aria-label="Color">
          {COLORS.map((c) => (
            <button type="button" key={c} className={`swatch ${c}`} aria-label={c} aria-pressed={form.color === c} onClick={() => setForm({ ...form, color: c })} />
          ))}
        </div>
        <div className="row">
          {routine && (
            <button type="button" className="btn ghost" onClick={() => { remove('routines', routine, 'Routine'); onClose() }}>
              <Trash2 size={15} /> Remove
            </button>
          )}
          <button className="btn">Save routine</button>
        </div>
      </form>
    </Modal>
  )
}

export default function Routines() {
  const { state, day, updateDay } = useStore()
  const [editing, setEditing] = useState(null)
  const sorted = [...state.routines].sort((a, b) => a.time.localeCompare(b.time))

  return (
    <section className="card">
      <header className="card-head">
        <h2>Your routine</h2>
        <button className="link" onClick={() => setEditing('new')}><Plus size={14} /> Add</button>
      </header>
      {sorted.length === 0 && <p className="muted">No routines yet. Add one small thing you would like to do.</p>}
      <ul className="routines">
        {sorted.map((r) => (
          <li key={r.id} className={day.done[r.id] ? 'done' : ''}>
            <button className={`check ${r.color}`} aria-pressed={!!day.done[r.id]} aria-label={`Mark ${r.title} done`} onClick={() => updateDay((d) => ({ done: { ...d.done, [r.id]: !d.done[r.id] } }))}>
              {day.done[r.id] && <Check size={12} />}
            </button>
            <time>{formatTime(r.time)}</time>
            <span className="routine-title">{r.title}</span>
            <button className="icon-btn small" aria-label={`Edit ${r.title}`} onClick={() => setEditing(r)}><Pencil size={13} /></button>
          </li>
        ))}
      </ul>
      {editing && <RoutineForm routine={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
    </section>
  )
}
