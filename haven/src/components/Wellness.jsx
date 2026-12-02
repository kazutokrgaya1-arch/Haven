import { Droplet, Footprints, Moon, Apple, Minus, Plus } from 'lucide-react'
import { useStore } from '../store.jsx'

const Meter = ({ value, label }) => (
  <div className="meter" role="progressbar" aria-label={label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(Math.min(value, 1) * 100)}>
    <span style={{ width: `${Math.min(value, 1) * 100}%` }} />
  </div>
)

function Card({ tone, icon: Icon, name, value, hint, progress, children }) {
  return (
    <article className={`well ${tone}`}>
      <div className="well-top">
        <span className="badge"><Icon size={18} /></span>
        <h3>{name}</h3>
      </div>
      <p className="well-value">{value}</p>
      <p className="muted small">{hint}</p>
      <Meter value={progress} label={`${name} progress`} />
      <div className="well-controls">{children}</div>
    </article>
  )
}

const Step = ({ onClick, label, children }) => (
  <button className="step" onClick={onClick} aria-label={label}>{children}</button>
)

export default function Wellness() {
  const { state, day, updateDay } = useStore()
  const { goals } = state
  const meals = ['Breakfast', 'Lunch', 'Dinner']
  const eaten = meals.filter((m) => day.meals[m]).length

  const setSleep = (v) => updateDay({ sleep: v === '' ? null : Math.min(24, Math.max(0, Number(v))) })

  return (
    <div className="wellness">
      <Card tone="sage" icon={Footprints} name="Movement" value={`${day.move} min`} hint={`Aiming for ${goals.move}`} progress={day.move / goals.move}>
        <Step label="Remove 5 minutes" onClick={() => updateDay((d) => ({ move: Math.max(0, d.move - 5) }))}><Minus size={15} /></Step>
        <Step label="Add 10 minutes" onClick={() => updateDay((d) => ({ move: d.move + 10 }))}><Plus size={15} /> 10 min</Step>
      </Card>
      <Card tone="sky" icon={Droplet} name="Water" value={`${(day.water / 1000).toFixed(2).replace(/0$/, '')} L`} hint={`Aiming for ${goals.water / 1000} L`} progress={day.water / goals.water}>
        <Step label="Remove a glass" onClick={() => updateDay((d) => ({ water: Math.max(0, d.water - 250) }))}><Minus size={15} /></Step>
        <Step label="Add a glass, 250 millilitres" onClick={() => updateDay((d) => ({ water: d.water + 250 }))}><Plus size={15} /> Glass</Step>
      </Card>
      <Card tone="apricot" icon={Apple} name="Nourishment" value={`${eaten} of 3`} hint={eaten === 3 ? 'Well fed today' : `Remember ${meals.find((m) => !day.meals[m]).toLowerCase()}`} progress={eaten / 3}>
        {meals.map((m) => (
          <button key={m} className={day.meals[m] ? 'step on' : 'step'} aria-pressed={!!day.meals[m]} aria-label={m} title={m} onClick={() => updateDay((d) => ({ meals: { ...d.meals, [m]: !d.meals[m] } }))}>
            {m[0]}
          </button>
        ))}
      </Card>
      <Card tone="lilac" icon={Moon} name="Sleep" value={day.sleep == null ? 'Not noted' : `${day.sleep} h`} hint="Last night" progress={(day.sleep || 0) / goals.sleep}>
        <input id="sleep-hours" className="input hours" type="number" min="0" max="24" step="0.5" inputMode="decimal" placeholder="Hours" aria-label="Hours slept last night" value={day.sleep ?? ''} onChange={(e) => setSleep(e.target.value)} />
      </Card>
    </div>
  )
}
