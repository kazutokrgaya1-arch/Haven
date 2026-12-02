// Original illustrations drawn in SVG: no image downloads, sharp at any size.
const SKIES = {
  morning: ['#cfe3dc', '#f6ead0', '#f4cf8b'],
  afternoon: ['#bfdbe0', '#e4f0e4', '#fff3cf'],
  evening: ['#3f5568', '#8f8fa6', '#f3e7c4'],
}

const Pine = ({ x, y, s = 1, fill }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-46 11-24H6L16-6H9L20 12H3V22H-3V12H-20L-9-6H-16L-6-24H-11Z" fill={fill} />
)

export function Landscape({ time }) {
  const [top, bottom, orb] = SKIES[time]
  return (
    <svg className="landscape" viewBox="0 0 800 340" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="800" height="340" fill="url(#sky)" />
      <circle cx="610" cy="82" r={time === 'evening' ? 26 : 38} fill={orb} />
      {time === 'evening' && <circle cx="598" cy="75" r="23" fill="#59677c" />}
      <path d="M0 190 C120 110 210 150 300 170 S480 90 590 140 720 150 800 110 V340 H0Z" fill="#9fbcaa" />
      <ellipse className="mist" cx="420" cy="205" rx="300" ry="22" fill="#fff" opacity=".35" />
      <path d="M0 235 C130 180 250 260 390 215 S640 170 800 210 V340 H0Z" fill="#6f9279" />
      <ellipse className="mist slow" cx="560" cy="250" rx="240" ry="16" fill="#fff" opacity=".22" />
      <path d="M0 290 C150 250 300 320 470 275 S690 250 800 270 V340 H0Z" fill="#466651" />
      <g>
        <path d="M588 262 V230 L622 206 656 230 V262Z" fill="#f5eedd" />
        <path d="M578 234 622 200 666 234 659 240 622 212 585 240Z" fill="#2f4637" />
        <rect x="602" y="234" width="14" height="14" rx="2" fill="#f2bd5c" />
        <rect x="630" y="240" width="12" height="22" rx="6" fill="#7c5f45" />
      </g>
      <Pine x="545" y="258" s="1.1" fill="#35523f" />
      <Pine x="690" y="254" s="1.35" fill="#35523f" />
      <Pine x="722" y="266" s=".9" fill="#2f4637" />
      <Pine x="60" y="292" s="1.2" fill="#2f4637" />
      <Pine x="98" y="300" s=".85" fill="#35523f" />
      <path d="M612 262 C600 290 520 300 500 340 H548 C565 305 640 292 630 262Z" fill="#d9cfa9" opacity=".75" />
    </svg>
  )
}

const SCENES = {
  yoga: ['#e8e1d0', (
    <>
      <rect y="86" width="240" height="34" fill="#d3c4a8" />
      <rect x="55" y="92" width="130" height="10" rx="5" fill="#7d9d82" />
      <circle cx="120" cy="38" r="11" fill="#8a6650" />
      <path d="M108 52h24l5 30h-34z" fill="#4f7560" />
      <path d="M110 56 86 74l12 5M130 56l24 18-12 5" stroke="#8a6650" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M84 91c10-16 30-6 36-8 6 2 26-8 36 8z" fill="#2f4637" />
    </>
  )],
  bowl: ['#f3e3cc', (
    <>
      <ellipse cx="120" cy="64" rx="66" ry="20" fill="#fffaf0" />
      <ellipse cx="120" cy="64" rx="54" ry="14" fill="#e3a352" />
      <path d="M54 64c4 34 34 46 66 46s62-12 66-46c-20 22-112 22-132 0z" fill="#fffaf0" />
      {[[96, 62, '#5f8a55'], [120, 68, '#c8603f'], [142, 60, '#5f8a55'], [112, 57, '#f6d98a'], [134, 69, '#f6d98a']].map(([x, y, c], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="5" fill={c} />
      ))}
      <path d="M100 38c-8-12 8-14 0-26M126 38c-8-12 8-14 0-26" stroke="#b9a285" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  )],
  forest: ['#d8e7dc', (
    <>
      <path d="M0 90Q70 55 130 82T240 70V120H0Z" fill="#8fae97" />
      {[20, 52, 80, 112, 150, 182, 214].map((x, i) => (
        <Pine key={x} x={x} y={88 + (i % 3) * 6} s={0.9 + (i % 2) * 0.45} fill={i % 2 ? '#2f4637' : '#4f7560'} />
      ))}
      <rect y="104" width="240" height="16" fill="#35523f" />
    </>
  )],
  rain: ['#cbd9dd', (
    <>
      <path d="M70 52a20 20 0 0 1 6-39 28 28 0 0 1 53-3 22 22 0 0 1 38 18 13 13 0 0 1-3 24z" fill="#f7faf9" />
      {[78, 100, 122, 144, 166].map((x, i) => (
        <path key={x} d={`M${x} ${66 + (i % 2) * 8}l-6 16`} stroke="#5f93ad" strokeWidth="4" strokeLinecap="round" />
      ))}
      <path d="M0 108q60-18 120-4t120-6v22H0z" fill="#8fae97" />
    </>
  )],
  tea: ['#eadfd6', (
    <>
      <rect y="92" width="240" height="28" fill="#cdb59d" />
      <path d="M88 52h58v20a29 24 0 0 1-58 0z" fill="#6f9279" />
      <path d="M145 58c20-4 20 24-4 22" stroke="#6f9279" strokeWidth="7" fill="none" />
      <path d="M105 42c-8-12 8-14 0-26M127 42c-8-12 8-14 0-26" stroke="#a8907a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M182 92V60q16 4 0 18-16-20 4-34 14 16-4 34" fill="#4f7560" />
    </>
  )],
  night: ['#46566b', (
    <>
      <circle cx="170" cy="36" r="17" fill="#f3e7c4" />
      <circle cx="162" cy="31" r="15" fill="#46566b" />
      {[[40, 24], [70, 48], [112, 18], [208, 62], [138, 56]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2" fill="#f3e7c4" />
      ))}
      <path d="M0 96q50-30 110-8t130-14v46H0z" fill="#2f4a47" />
    </>
  )],
}

export function Scene({ name }) {
  const [bg, content] = SCENES[name]
  return (
    <svg className="scene" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="240" height="120" fill={bg} />
      {content}
    </svg>
  )
}

// A plant that grows with the number of gentle things done that day (0 to 7)
export function Plant({ count, flower = '#e2a93b' }) {
  return (
    <svg className="plant" viewBox="0 0 60 60" aria-hidden="true">
      <path d="M12 53q18-8 36 0z" fill="#b89a78" />
      {count === 0 && <ellipse cx="30" cy="48.5" rx="3.5" ry="2.5" fill="#7c5f45" />}
      {count > 0 && <path d={`M30 50V${count >= 5 ? 20 : count >= 3 ? 28 : 38}`} stroke="#4f7560" strokeWidth="2.5" strokeLinecap="round" />}
      {count > 0 && <path d="M30 42q-12 1-13-10 12-1 13 10M30 39q12 1 13-10-12-1-13 10" fill="#7fa67f" />}
      {count >= 3 && <path d="M30 31q-10 0-11-9 10 0 11 9" fill="#5f8a67" />}
      {count >= 3 && count < 5 && <circle cx="30" cy="26" r="4" fill="#a8c5a0" />}
      {count >= 5 && (
        <g>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="30" cy="11" rx="5" ry="7.5" fill={flower} transform={`rotate(${a} 30 18)`} />
          ))}
          <circle cx="30" cy="18" r="4.5" fill="#fff3cf" />
        </g>
      )}
    </svg>
  )
}

export function Face({ level }) {
  const mouth = ['M10 22q6-6 12 0', 'M10 21q6-3 12 0', 'M11 20h10', 'M10 19q6 5 12 0', 'M9 18q7 10 14 0'][level - 1]
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="16" cy="16" r="14" />
      <path d="M11 12v1M21 12v1" strokeWidth="2.6" />
      <path d={mouth} />
    </svg>
  )
}

export const Logo = () => (
  <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
    <rect width="40" height="40" rx="13" fill="#2f4637" />
    <path d="M9 20 20 10l11 10v10H9z" fill="#f8f5ec" />
    <path d="M20 29v-7M20 25q-6 0-6-6 6 0 6 6M20 22q6 0 6-6-6 0-6 6" stroke="#4f7560" strokeWidth="1.8" fill="#8fb592" strokeLinecap="round" />
  </svg>
)
