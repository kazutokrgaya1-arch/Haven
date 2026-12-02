import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { ACTIVITIES } from '../data.js'
import { Scene } from './Art.jsx'

export default function Recommended({ open }) {
  const { day } = useStore()
  const [all, setAll] = useState(false)
  // Activities that suit today's mood come first
  const sorted = [...ACTIVITIES].sort((a, b) => b.moods.includes(day.mood) - a.moods.includes(day.mood))

  return (
    <section>
      <header className="section-head">
        <h2>{day.mood ? 'Picked for how you feel' : 'Recommended for you'}</h2>
        <button className="link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : 'See all'}</button>
      </header>
      <div className="recs">
        {(all ? sorted : sorted.slice(0, 3)).map((a) => (
          <button key={a.id} className="rec" onClick={() => open({ type: 'activity', id: a.id })}>
            <Scene name={a.art} />
            <span className="rec-text">
              <span>
                <strong>{a.title}</strong>
                <span className="muted small">{a.detail}</span>
              </span>
              <span className="go">{day.activities.includes(a.id) ? <Check size={15} /> : <ChevronRight size={15} />}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
