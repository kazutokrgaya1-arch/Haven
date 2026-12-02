import { useState } from 'react'
import { Check } from 'lucide-react'
import { useStore } from '../store.jsx'
import { careFor } from '../lib/care.js'
import { MOODS } from '../data.js'
import { Plant } from './Art.jsx'

export default function Progress() {
  const { state, day, today } = useStore()
  const [open, setOpen] = useState(false)
  const items = careFor(state, today)
  const count = items.filter((i) => i.done).length
  const R = 52
  const C = 2 * Math.PI * R
  const message = count === 0 ? 'Start anywhere you like.' : count < 4 ? 'That is a kind start.' : count < 7 ? 'You are taking good care.' : 'A full, gentle day.'

  return (
    <section className="card progress">
      <header className="card-head">
        <h2>Today’s progress</h2>
        <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide details' : 'View details'}</button>
      </header>
      <div className="progress-body">
        <div className="ring" role="img" aria-label={`${count} of ${items.length} gentle things done`}>
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r={R} className="ring-track" />
            <circle cx="60" cy="60" r={R} className="ring-fill" strokeDasharray={C} strokeDashoffset={C * (1 - count / items.length)} style={{ opacity: count ? 1 : 0 }} />
          </svg>
          <Plant count={count} flower={MOODS.find((m) => m.id === day.mood)?.color} />
        </div>
        <div>
          <p className="ring-count">{count} of {items.length}</p>
          <p className="muted">gentle things today. {message}</p>
        </div>
      </div>
      {open && (
        <ul className="checklist">
          {items.map((i) => (
            <li key={i.id} className={i.done ? 'done' : ''}>
              <span className="tick">{i.done && <Check size={12} />}</span>
              {i.label}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
