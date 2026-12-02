import { useState } from 'react'
import { BookOpen, Flower2, Play, RefreshCw, Smile, Wind } from 'lucide-react'
import { REMINDERS } from '../data.js'
import { partOfDay, fromKey } from '../lib/date.js'
import { useStore } from '../store.jsx'
import { Landscape } from '../components/Art.jsx'
import Wellness from '../components/Wellness.jsx'
import Progress from '../components/Progress.jsx'
import Routines from '../components/Routines.jsx'
import Recommended from '../components/Recommended.jsx'
import MoodCheckIn from '../components/MoodCheckIn.jsx'

export default function Dashboard({ go, open }) {
  const { today } = useStore()
  const [offset, setOffset] = useState(0)
  const reminder = REMINDERS[(fromKey(today).getDate() + offset) % REMINDERS.length]
  const time = partOfDay()

  const checkIn = () => {
    const el = document.getElementById('check-in')
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.querySelector('button').focus({ preventScroll: true })
  }

  const actions = [
    { label: 'Meditate', icon: Flower2, tone: 'sage', run: () => open({ type: 'meditate' }) },
    { label: 'Write in journal', icon: BookOpen, tone: 'apricot', run: () => go('journal') },
    { label: 'Track mood', icon: Smile, tone: 'sky', run: checkIn },
    { label: 'Breathing', icon: Wind, tone: 'lilac', run: () => open({ type: 'breathe' }) },
  ]

  return (
    <div className="dashboard">
      <section className={`hero ${time}`} aria-label="Today’s reminder">
        <Landscape time={time} />
        <div className="hero-text">
          <p className="hero-quote">{reminder}</p>
          <div className="row">
            <button className="btn light" onClick={() => open({ type: 'breathe' })}><Play size={14} /> Take a deep breath</button>
            <button className="icon-btn glass" onClick={() => setOffset(offset + 1)} aria-label="Show another reminder"><RefreshCw size={15} /></button>
          </div>
        </div>
      </section>

      <div className="a-progress"><Progress /></div>

      <section className="card a-mood" id="check-in">
        <header className="card-head">
          <h2>How are you feeling?</h2>
          <button className="link" onClick={() => go('mood')}>Mood history</button>
        </header>
        <MoodCheckIn />
      </section>

      <section className="a-wellness">
        <header className="section-head">
          <h2>Your daily wellness</h2>
          <button className="link" onClick={() => go('preferences')}>Edit goals</button>
        </header>
        <Wellness />
      </section>

      <section className="card a-actions">
        <header className="card-head"><h2>Quick actions</h2></header>
        <div className="actions">
          {actions.map(({ label, icon: Icon, tone, run }) => (
            <button key={label} className={`action ${tone}`} onClick={run}>
              <span className="badge"><Icon size={17} /></span>
              {label}
            </button>
          ))}
        </div>
      </section>

      <div className="a-recs"><Recommended open={open} /></div>
      <div className="a-routine"><Routines /></div>
    </div>
  )
}
