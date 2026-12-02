// Sounds are generated in the browser, so there are no audio files to host.
const Ctx = () => window.AudioContext || window.webkitAudioContext

export function chime() {
  try {
    const ctx = new (Ctx())()
    ;[528, 792].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const t = ctx.currentTime + i * 0.25
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.15, t + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.5)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 2.6)
    })
    setTimeout(() => ctx.close(), 3500)
  } catch {
    // No audio support
  }
}

export function startAmbient() {
  const ctx = new (Ctx())()
  const master = ctx.createGain()
  master.gain.setValueAtTime(0.0001, ctx.currentTime)
  master.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 2)
  master.connect(ctx.destination)

  // Rain: looped filtered noise
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.05 * (Math.random() * 2 - 1)) / 1.02
    data[i] = last * 2 + (Math.random() * 2 - 1) * 0.08
  }
  const rain = ctx.createBufferSource()
  rain.buffer = buffer
  rain.loop = true
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 2200
  rain.connect(filter).connect(master)
  rain.start()

  // Soft chord that slowly swells
  ;[196, 246.9, 293.7].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const lfo = ctx.createOscillator()
    const depth = ctx.createGain()
    osc.frequency.value = freq
    gain.gain.value = 0.035
    lfo.frequency.value = 0.05 + i * 0.03
    depth.gain.value = 0.025
    lfo.connect(depth).connect(gain.gain)
    osc.connect(gain).connect(master)
    osc.start()
    lfo.start()
  })

  return () => ctx.close()
}
