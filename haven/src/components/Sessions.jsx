import { useEffect, useRef, useState } from 'react'
import { Check, Play, Square } from 'lucide-react'
import Modal from './Modal.jsx'
import { Scene } from './Art.jsx'
import { useStore } from '../store.jsx'
import { chime, startAmbient } from '../lib/audio.js'
import { ACTIVITIES } from '../data.js'

function useElapsed(running) {
  const [ms, setMs] = useState(0)
  useEffect(() => {
    if (!running) return
    const start = Date.now()
    const id = setInterval(() => setMs(Date.now() - start), 100)
    return () => {
      clearInterval(id)
      setMs(0)
    }
  }, [running])
  return ms
}

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const PATTERNS = {
  Calm: [['Breathe in', 4, 1], ['Breathe out', 6, 0.55]],
  Box: [['Breathe in', 4, 1], ['Hold', 4, 1], ['Breathe out', 4, 0.55], ['Hold', 4, 0.55]],
  '4-7-8': [['Breathe in', 4, 1], ['Hold', 7, 1], ['Breathe out', 8, 0.55]],
}

function Choices({ label, options, value, onChange, render = (x) => x }) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} className={o === value ? 'chip active' : 'chip'} aria-pressed={o === value} onClick={() => onChange(o)}>
          {render(o)}
        </button>
      ))}
    </div>
  )
}

function Timed({ kind, onClose }) {
  const { updateDay, notify } = useStore()
  const breathing = kind === 'breathe'
  const [pattern, setPattern] = useState('Calm')
  const [minutes, setMinutes] = useState(breathing ? 1 : 5)
  const [running, setRunning] = useState(false)
  const elapsed = useElapsed(running) / 1000
  const total = minutes * 60

  const phases = PATTERNS[pattern]
  const cycle = phases.reduce((sum, p) => sum + p[1], 0)
  let into = elapsed % cycle
  const phase = phases.find((p) => (into < p[1] ? true : ((into -= p[1]), false))) || phases[0]

  const finish = (seconds) => {
    setRunning(false)
    if (seconds >= 30) {
      const mins = Math.max(1, Math.round(seconds / 60))
      updateDay((d) => ({ mindful: d.mindful + mins }))
      notify(`${mins} mindful ${mins === 1 ? 'minute' : 'minutes'} saved`)
    }
  }

  useEffect(() => {
    if (running && elapsed >= total) {
      chime()
      finish(total)
    }
  }, [elapsed, running, total])

  const close = () => {
    if (running) finish(elapsed)
    onClose()
  }

  return (
    <Modal title={breathing ? 'Breathing exercise' : 'Meditate'} onClose={close}>
      <div className="session">
        {!running && breathing && <Choices label="Breathing pattern" options={Object.keys(PATTERNS)} value={pattern} onChange={setPattern} />}
        {!running && (
          <Choices label="Length" options={breathing ? [1, 3, 5] : [3, 5, 10, 20]} value={minutes} onChange={setMinutes} render={(m) => `${m} min`} />
        )}
        <div className="orb-wrap">
          <div
            className={!breathing && running ? 'orb pulse' : 'orb'}
            style={breathing ? { transform: `scale(${running ? phase[2] : 0.7})`, transitionDuration: `${running ? phase[1] : 0.6}s` } : undefined}
          />
          <div className="orb-text" aria-live="polite">
            {running ? (breathing ? phase[0] : clock(total - elapsed)) : 'Ready when you are'}
          </div>
        </div>
        <p className="muted">
          {running && breathing ? `${clock(total - elapsed)} left` : breathing ? 'Follow the circle. Stop whenever you like.' : 'Sit comfortably. Notice your breath and let thoughts pass. A chime marks the end.'}
        </p>
        {running ? (
          <button className="btn ghost" onClick={() => finish(elapsed)}><Square size={15} /> Stop</button>
        ) : (
          <button className="btn" onClick={() => setRunning(true)}><Play size={15} /> Begin</button>
        )}
      </div>
    </Modal>
  )
}

function Activity({ id, onClose }) {
  const { day, updateDay, notify } = useStore()
  const activity = ACTIVITIES.find((a) => a.id === id)
  const [playing, setPlaying] = useState(false)
  const stop = useRef(null)
  const done = day.activities.includes(id)

  useEffect(() => () => stop.current?.(), [])

  const toggleSound = () => {
    if (playing) {
      stop.current?.()
      stop.current = null
    } else {
      try {
        stop.current = startAmbient()
      } catch {
        notify('This browser could not play sound')
        return
      }
    }
    setPlaying(!playing)
  }

  return (
    <Modal title={activity.title} onClose={onClose}>
      <Scene name={activity.art} />
      {activity.steps.length > 1 ? (
        <ol className="steps">{activity.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      ) : (
        <p>{activity.steps[0]}</p>
      )}
      <div className="row">
        {activity.sound && (
          <button className="btn ghost" onClick={toggleSound}>
            {playing ? <><Square size={15} /> Stop sound</> : <><Play size={15} /> Play sound</>}
          </button>
        )}
        <button
          className="btn"
          disabled={done}
          onClick={() => {
            updateDay((d) => ({ activities: [...d.activities, id] }))
            notify('Marked as done')
            onClose()
          }}
        >
          <Check size={15} /> {done ? 'Done today' : 'Mark as done'}
        </button>
      </div>
    </Modal>
  )
}

export default function Session({ session, onClose }) {
  if (!session) return null
  if (session.type === 'activity') return <Activity id={session.id} onClose={onClose} />
  return <Timed kind={session.type} onClose={onClose} />
}
