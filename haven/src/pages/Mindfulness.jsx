import { Flower2, Wind } from 'lucide-react'
import { useStore } from '../store.jsx'
import Recommended from '../components/Recommended.jsx'

export default function Mindfulness({ open }) {
  const { day } = useStore()
  return (
    <div className="stack">
      <div className="split even">
        {[
          { type: 'breathe', icon: Wind, title: 'Breathing exercise', text: 'Calm, box or 4-7-8 breathing with a circle to follow.', tone: 'lilac' },
          { type: 'meditate', icon: Flower2, title: 'Meditate', text: 'A quiet timer from 3 to 20 minutes with a soft chime.', tone: 'sage' },
        ].map(({ type, icon: Icon, title, text, tone }) => (
          <button key={type} className={`feature ${tone}`} onClick={() => open({ type })}>
            <span className="badge"><Icon size={20} /></span>
            <strong>{title}</strong>
            <span className="muted">{text}</span>
          </button>
        ))}
      </div>
      <p className="muted">Mindful minutes today: {day.mindful}</p>
      <Recommended open={open} />
    </div>
  )
}
