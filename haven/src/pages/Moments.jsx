import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { uid, useStore } from '../store.jsx'
import { formatDay } from '../lib/date.js'

const TONES = ['apricot', 'sage', 'sky', 'lilac']

export default function Moments() {
  const { state, today, upsert, remove, notify } = useStore()
  const [text, setText] = useState('')

  const save = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    upsert('moments', { id: uid(), date: today, text: text.trim(), tone: TONES[state.moments.length % TONES.length] })
    setText('')
    notify('Moment kept')
  }

  return (
    <div className="stack">
      <form className="card inline-form" onSubmit={save}>
        <input id="moment-text" className="input" maxLength={200} value={text} onChange={(e) => setText(e.target.value)} placeholder="Something small that made you smile" aria-label="Happy moment" />
        <button className="btn" disabled={!text.trim()}>Keep this moment</button>
      </form>
      {state.moments.length === 0 && <p className="muted">Your jar is empty for now. The first moment can be tiny.</p>}
      <div className="notes">
        {[...state.moments].reverse().map((m) => (
          <article key={m.id} className={`note ${m.tone}`}>
            <p>{m.text}</p>
            <footer>
              <span className="muted small">{formatDay(m.date)}</span>
              <button className="icon-btn small" aria-label="Delete moment" onClick={() => remove('moments', m, 'Moment')}><Trash2 size={14} /></button>
            </footer>
          </article>
        ))}
      </div>
    </div>
  )
}
