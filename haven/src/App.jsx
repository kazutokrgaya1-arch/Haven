import { useEffect, useState } from 'react'
import { BookOpen, Flower2, Heart, House, Menu, Moon, Settings as Cog, Smile, Sprout } from 'lucide-react'
import { useStore } from './store.jsx'
import { partOfDay } from './lib/date.js'
import { Logo } from './components/Art.jsx'
import Session from './components/Sessions.jsx'
import Dashboard from './pages/Dashboard.jsx'
import MoodPage from './pages/MoodPage.jsx'
import Journal from './pages/Journal.jsx'
import Garden from './pages/Garden.jsx'
import Mindfulness from './pages/Mindfulness.jsx'
import Sleep from './pages/Sleep.jsx'
import Moments from './pages/Moments.jsx'
import Settings from './pages/Settings.jsx'

const PAGES = [
  { id: 'home', label: 'Dashboard', icon: House, view: Dashboard },
  { id: 'mood', label: 'My Mood', icon: Smile, view: MoodPage },
  { id: 'journal', label: 'Journal', icon: BookOpen, view: Journal },
  { id: 'garden', label: 'My Garden', icon: Sprout, view: Garden },
  { id: 'mindfulness', label: 'Mindfulness', icon: Flower2, view: Mindfulness },
  { id: 'sleep', label: 'Sleep', icon: Moon, view: Sleep },
  { id: 'moments', label: 'Happy Moments', icon: Heart, view: Moments },
  { id: 'preferences', label: 'Settings', icon: Cog, view: Settings },
]

const fromHash = () => {
  const id = window.location.hash.slice(1)
  return PAGES.some((p) => p.id === id) ? id : 'home'
}

export default function App() {
  const { state, toast, dismissToast } = useStore()
  const [page, setPage] = useState(fromHash)
  const [menu, setMenu] = useState(false)
  const [session, setSession] = useState(null)

  useEffect(() => {
    const sync = () => setPage(fromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const go = (id) => {
    setPage(id)
    setMenu(false)
    try {
      window.location.hash = id
    } catch {
      // Navigation still works without the URL
    }
    window.scrollTo(0, 0)
  }

  const current = PAGES.find((p) => p.id === page)
  const View = current.view
  const time = partOfDay()
  const name = state.name.trim()

  return (
    <div className="shell">
      <aside className={menu ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <Logo />
          <div>
            <strong>Haven</strong>
            <span>A softer place to land</span>
          </div>
        </div>
        <nav aria-label="Main">
          {PAGES.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav nav-${id}`} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)} title={label}>
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main>
        <header className="welcome">
          {page === 'home' ? (
            <>
              <h1>Good {time}{name && `, ${name}`} <span aria-hidden="true">{time === 'evening' ? '🌙' : '☀️'}</span></h1>
              <p>You’re doing great. Keep going at your own pace.</p>
            </>
          ) : (
            <h1>{current.label}</h1>
          )}
          <time className="date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</time>
        </header>
        <View go={go} open={setSession} />
      </main>

      <nav className="tabbar" aria-label="Quick navigation">
        {PAGES.slice(0, 4).map(({ id, label, icon: Icon }) => (
          <button key={id} aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}>
            <Icon size={20} />
            <span>{label.replace('My ', '')}</span>
          </button>
        ))}
        <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <Menu size={20} />
          <span>More</span>
        </button>
      </nav>
      {menu && <button className="scrim" aria-label="Close menu" onClick={() => setMenu(false)} />}

      <Session session={session} onClose={() => setSession(null)} />

      {toast && (
        <div className="toast" role="status">
          {toast.message}
          {toast.undo && <button onClick={() => { toast.undo(); dismissToast() }}>Undo</button>}
        </div>
      )}
    </div>
  )
}
