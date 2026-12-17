import { useMemo } from 'react'

// Security-print background (the fine wavy lines and rosette found on passport pages).

function waves(w, h, count, amp, freq) {
  const gap = h / count
  const out = []
  for (let i = 0; i <= count; i++) {
    const y0 = i * gap
    let d = ''
    for (let x = 0; x <= w; x += 5) {
      const y = y0 + amp * Math.sin(x * freq + i * 0.42) + amp * 0.35 * Math.sin(x * freq * 2.7 + i)
      d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`
    }
    out.push(d)
  }
  return out
}

function rosette(cx, cy, R, r, dist, loops) {
  let d = ''
  const steps = 1600
  const tMax = Math.PI * 2 * loops
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * tMax
    const x = cx + (R - r) * Math.cos(t) + dist * Math.cos(((R - r) / r) * t)
    const y = cy + (R - r) * Math.sin(t) - dist * Math.sin(((R - r) / r) * t)
    d += `${s === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
  }
  return d
}

export default function Guilloche({ variant = 'page', className = '' }) {
  const paths = useMemo(() => {
    if (variant === 'cover') {
      return [rosette(150, 210, 130, 39, 96, 13), rosette(150, 210, 90, 27, 50, 9)]
    }
    if (variant === 'waves') {
      return waves(300, 420, 46, 3.2, 0.045)
    }
    return [...waves(300, 420, 40, 3, 0.05), rosette(215, 315, 80, 28, 44, 7)]
  }, [variant])

  return (
    <svg
      className={`guilloche guilloche--${variant} ${className}`}
      viewBox="0 0 300 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
