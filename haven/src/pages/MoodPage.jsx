import { useStore } from '../store.jsx'
import { MOODS } from '../data.js'
import { formatDay, lastDays } from '../lib/date.js'
import MoodCheckIn from '../components/MoodCheckIn.jsx'
import { Face } from '../components/Art.jsx'

export default function MoodPage() {
  const { state } = useStore()
  const days = lastDays(14)
  const find = (key) => MOODS.find((m) => m.id === state.days[key]?.mood)
  const logged = Object.keys(state.days).filter((k) => state.days[k].mood).sort().reverse()

  return (
    <div className="stack">
      <section className="card">
        <header className="card-head"><h2>How are you feeling today?</h2></header>
        <MoodCheckIn />
      </section>
      <section className="card">
        <header className="card-head"><h2>Last two weeks</h2></header>
        <div className="chart">
          {days.map((key) => {
            const m = find(key)
            return (
              <div key={key} className="bar" title={`${formatDay(key)}: ${m ? m.label : 'no check-in'}`}>
                <div className="bar-track"><span style={{ height: m ? `${m.face * 20}%` : 0, background: m?.color }} /></div>
                <small>{formatDay(key, { day: 'numeric' })}</small>
              </div>
            )
          })}
        </div>
        <p className="muted small">Taller bars are brighter days. Every kind of day is welcome here.</p>
      </section>
      <section className="card">
        <header className="card-head"><h2>Your check-ins</h2></header>
        {logged.length === 0 && <p className="muted">Pick a face above and it will appear here.</p>}
        <ul className="list">
          {logged.slice(0, 30).map((key) => {
            const m = find(key)
            return (
              <li key={key}>
                <span style={{ color: m.color }}><Face level={m.face} /></span>
                <div>
                  <strong>{m.label}</strong>
                  <span className="muted small">{formatDay(key)}</span>
                  {state.days[key].moodNote && <p>{state.days[key].moodNote}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
