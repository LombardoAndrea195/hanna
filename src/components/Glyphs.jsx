// Cover emblem: an arched door inside a compass ring.
// A nod to the thesis idea that some students have to build the door before they can open it.
export function Emblem({ className = '' }) {
  const ticks = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2
    const r1 = i % 3 === 0 ? 40 : 42.5
    return (
      <line
        key={i}
        x1={50 + Math.cos(a) * r1}
        y1={50 + Math.sin(a) * r1}
        x2={50 + Math.cos(a) * 45}
        y2={50 + Math.sin(a) * 45}
      />
    )
  })
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="47.5" strokeWidth="1" />
        <circle cx="50" cy="50" r="38" strokeWidth="0.8" />
        <g strokeWidth="0.8">{ticks}</g>
        {/* door frame */}
        <path d="M37 72 V46 A13 13 0 0 1 63 46 V72" strokeWidth="1.6" />
        {/* open door leaf */}
        <path d="M37 72 L46 68 V44.5 L37 46" strokeWidth="1.2" />
        <circle cx="44" cy="57" r="0.9" fill="currentColor" stroke="none" />
        {/* light through the doorway */}
        <path d="M50 49 V66 M55 47 V66 M60 49 V66" strokeWidth="0.6" opacity="0.7" />
        <line x1="31" y1="72" x2="69" y2="72" strokeWidth="1.6" />
        <line x1="40" y1="76" x2="60" y2="76" strokeWidth="0.8" />
      </g>
    </svg>
  )
}

// ICAO e-passport chip symbol.
export function Chip({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 26" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="1" y="1" width="38" height="24" rx="3" />
        <circle cx="20" cy="13" r="5" />
        <line x1="1" y1="13" x2="15" y2="13" />
        <line x1="25" y1="13" x2="39" y2="13" />
      </g>
    </svg>
  )
}

const iconPaths = {
  mail: 'M3 6.5h18v11H3z M3.5 7l8.5 6.5L20.5 7',
  phone:
    'M6.6 3.5h3l1.4 4-2 1.3a10.5 10.5 0 0 0 6.2 6.2l1.3-2 4 1.4v3a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z',
  linkedin: 'M4 9.5h3.2V20H4z M5.6 4.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z M10.2 9.5h3v1.6c.5-1 1.8-1.9 3.4-1.9 3 0 3.6 2 3.6 4.6V20H17v-5.4c0-1.3-.1-2.7-1.8-2.7s-2 1.3-2 2.6V20h-3z',
  card: 'M3 5.5h18v13H3z M6.5 10.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0z M5.5 15.5c.5-1.5 1.6-2.2 3-2.2s2.5.7 3 2.2 M13.5 9.5h5 M13.5 12.5h5 M13.5 15.5h3',
}

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={iconPaths[name]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
