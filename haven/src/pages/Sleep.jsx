import { useState } from 'react'
import { useStore } from '../store.jsx'
import { dayKey, formatDay, lastDays } from '../lib/date.js'

const hoursBetween = (bed, wake) => {
  const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
  return Math.round((((mins(wake) - mins(bed) + 1440) % 1440) / 60) * 10) / 10
}

export default function Sleep() {
  const { state, updateDay, notify } = useStore()
  const [date, setDate] = useState(dayKey)
  const [bed, setBed] = useState('22:30')
  const [wake, setWake] = useState('06:30')
  const week = lastDays(7)
  const logged = week.map((k) => state.days[k]?.sleep).filter((h) => h != null)
  const average = logged.length ? (logged.reduce((a, b) => a + b, 0) / logged.length).toFixed(1) : null
  const top = Math.max(10, ...logged)

  return (
    <div className="split">
      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          updateDay({ sleep: hoursBetween(bed, wake) }, date)
          notify('Sleep saved')
        }}
      >
        <header className="card-head"><h2>Note a night</h2></header>
        <label>Woke up on<input id="sleep-date" className="input" type="date" required max={dayKey()} value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>Went to bed<input id="sleep-bed" className="input" type="time" required value={bed} onChange={(e) => setBed(e.target.value)} /></label>
        <label>Woke at<input id="sleep-wake" className="input" type="time" required value={wake} onChange={(e) => setWake(e.target.value)} /></label>
        <p className="muted">That is {hoursBetween(bed, wake)} hours.</p>
        <button className="btn">Save sleep</button>
      </form>
      <section className="card">
        <header className="card-head"><h2>This week</h2></header>
        <p className="muted">{average ? `You averaged ${average} hours over ${logged.length} noted ${logged.length === 1 ? 'night' : 'nights'}.` : 'Note a night to see your week take shape.'}</p>
        <div className="chart sleep-chart">
          {week.map((key) => {
            const h = state.days[key]?.sleep
            return (
              <div key={key} className="bar" title={`${formatDay(key)}: ${h == null ? 'not noted' : `${h} hours`}`}>
                <small>{h == null ? '' : `${h}h`}</small>
                <div className="bar-track"><span style={{ height: `${((h || 0) / top) * 100}%` }} /></div>
                <small>{formatDay(key, { weekday: 'short' })}</small>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
