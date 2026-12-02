import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { uid, useStore } from '../store.jsx'

const PROMPTS = ['What felt gentle today?', 'What is taking up space in your mind?', 'Who made you feel safe lately?', 'What would you tell a friend who had your day?']

export default function Journal() {
  const { state, upsert, remove, notify } = useStore()
  const blank = { id: null, title: '', body: '' }
  const [draft, setDraft] = useState(blank)
  const [query, setQuery] = useState('')
  const [prompt, setPrompt] = useState(() => new Date().getDate() % PROMPTS.length)

  const entries = [...state.journal]
    .sort((a, b) => b.created - a.created)
    .filter((e) => `${e.title} ${e.body}`.toLowerCase().includes(query.toLowerCase()))

  const save = (e) => {
    e.preventDefault()
    if (!draft.body.trim()) return notify('Write a few words before saving')
    upsert('journal', { ...draft, id: draft.id || uid(), created: draft.created || Date.now(), title: draft.title.trim() })
    setDraft(blank)
    notify('Entry saved')
  }

  return (
    <div className="split">
      <form className="card form" onSubmit={save}>
        <header className="card-head">
          <h2>{draft.id ? 'Edit entry' : 'New entry'}</h2>
          <button type="button" className="link" onClick={() => setPrompt((prompt + 1) % PROMPTS.length)}>Another prompt</button>
        </header>
        <input id="entry-title" className="input" placeholder="Title (optional)" aria-label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        <textarea id="entry-body" className="input" rows="11" placeholder={PROMPTS[prompt]} aria-label="Journal entry" value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
        <div className="row">
          {draft.id && <button type="button" className="btn ghost" onClick={() => setDraft(blank)}>Cancel</button>}
          <button className="btn">Save entry</button>
        </div>
      </form>
      <section className="card">
        <header className="card-head"><h2>Past entries</h2></header>
        <input id="entry-search" className="input" type="search" placeholder="Search your journal" aria-label="Search entries" value={query} onChange={(e) => setQuery(e.target.value)} />
        {entries.length === 0 && <p className="muted">{query ? 'No entries match that search.' : 'Your saved entries will appear here.'}</p>}
        <ul className="list">
          {entries.map((e) => (
            <li key={e.id}>
              <button className="entry" onClick={() => setDraft(e)}>
                <strong>{e.title || 'Untitled'}</strong>
                <span className="muted small">{new Date(e.created).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                <span className="clamp">{e.body}</span>
              </button>
              <button className="icon-btn small" aria-label={`Delete ${e.title || 'entry'}`} onClick={() => { remove('journal', e, 'Entry'); if (draft.id === e.id) setDraft(blank) }}>
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
