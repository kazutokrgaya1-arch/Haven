import { useStore } from '../store.jsx'
import { MOODS } from '../data.js'
import { Face } from './Art.jsx'

export default function MoodCheckIn() {
  const { day, updateDay, notify } = useStore()
  return (
    <>
      <div className="moods" role="group" aria-label="How are you feeling?">
        {MOODS.map((m) => (
          <button
            key={m.id}
            className={day.mood === m.id ? 'mood active' : 'mood'}
            style={{ '--mood': m.color }}
            aria-pressed={day.mood === m.id}
            onClick={() => {
              updateDay({ mood: m.id })
              notify(`Mood saved: ${m.label.toLowerCase()}`)
            }}
          >
            <Face level={m.face} />
            <span>{m.label}</span>
          </button>
        ))}
      </div>
      {day.mood && (
        <input
          id="mood-note"
          className="input"
          value={day.moodNote}
          maxLength={160}
          onChange={(e) => updateDay({ moodNote: e.target.value })}
          placeholder="Add a few words, if you like"
          aria-label="Mood note"
        />
      )}
    </>
  )
}
