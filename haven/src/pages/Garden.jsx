import { useStore } from '../store.jsx'
import { careCount } from '../lib/care.js'
import { formatDay, lastDays } from '../lib/date.js'
import { MOODS } from '../data.js'
import { Plant } from '../components/Art.jsx'

export default function Garden() {
  const { state, today } = useStore()
  const plots = lastDays(28).map((key) => ({ key, count: careCount(state, key) }))
  const growing = plots.filter((p) => p.count > 0).length
  const blooms = plots.filter((p) => p.count >= 5).length

  return (
    <div className="stack">
      <section className="card">
        <header className="card-head"><h2>The last four weeks</h2></header>
        <p className="muted">
          {growing === 0
            ? 'Do one gentle thing today and your first sprout will appear.'
            : `${growing} ${growing === 1 ? 'plant is' : 'plants are'} growing, ${blooms} in bloom. Quiet days are just resting soil.`}
        </p>
        <div className="garden">
          {plots.map(({ key, count }) => (
            <figure key={key} className={key === today ? 'plot today' : 'plot'} title={`${formatDay(key)}: ${count} gentle things`}>
              <Plant count={count} flower={MOODS.find((m) => m.id === state.days[key]?.mood)?.color} />
              <figcaption>{key === today ? 'Today' : formatDay(key, { month: 'short', day: 'numeric' })}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="card legend">
        <div><Plant count={1} /><span>1 or 2 things: a sprout</span></div>
        <div><Plant count={3} /><span>3 or 4: leaves</span></div>
        <div><Plant count={5} /><span>5 or more: a flower in your mood’s color</span></div>
      </section>
    </div>
  )
}
