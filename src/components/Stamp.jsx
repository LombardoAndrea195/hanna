import { useId } from 'react'
import { useInView } from '../hooks.js'

// Rough fit: shrink the font size until `text` fits `width` user units.
const fit = (text = '', width, max, ratio = 0.72) => Math.min(max, width / Math.max(1, text.length * ratio))

function Circle({ id, top, bottom, big, small }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <g filter="url(#ink-grain)">
        <circle cx="100" cy="100" r="93" fill="none" strokeWidth="4" />
        <circle cx="100" cy="100" r="86" fill="none" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="55" fill="none" strokeWidth="1.2" />
        <path id={`${id}-t`} d="M 34,100 A 66,66 0 0 1 166,100" fill="none" stroke="none" />
        <path id={`${id}-b`} d="M 23,100 A 77,77 0 0 0 177,100" fill="none" stroke="none" />
        <text textAnchor="middle" fontSize={fit(top, 170, 13)} letterSpacing="1.4">
          <textPath href={`#${id}-t`} startOffset="50%">
            {top}
          </textPath>
        </text>
        <text textAnchor="middle" fontSize={fit(bottom, 180, 12)} letterSpacing="1.4">
          <textPath href={`#${id}-b`} startOffset="50%">
            {bottom}
          </textPath>
        </text>
        <circle cx="29" cy="100" r="2.6" stroke="none" />
        <circle cx="171" cy="100" r="2.6" stroke="none" />
        <text x="100" y={small ? 106 : 111} textAnchor="middle" fontSize={fit(big, 92, 30, 0.62)}>
          {big}
        </text>
        {small && (
          <text x="100" y="127" textAnchor="middle" fontSize="8.5" letterSpacing="1.6">
            {small}
          </text>
        )}
      </g>
    </svg>
  )
}

function Rect({ top, bottom, big }) {
  return (
    <svg viewBox="0 0 240 150" aria-hidden="true">
      <g filter="url(#ink-grain)">
        <rect x="4" y="4" width="232" height="142" rx="8" fill="none" strokeWidth="4" />
        <rect x="12" y="12" width="216" height="126" rx="4" fill="none" strokeWidth="1.2" />
        <text x="120" y="40" textAnchor="middle" fontSize={fit(top, 188, 15)} letterSpacing="2">
          {top}
        </text>
        <line x1="30" x2="210" y1="52" y2="52" strokeWidth="1.2" />
        <text x="120" y="95" textAnchor="middle" fontSize={fit(big, 190, 40, 0.6)}>
          {big}
        </text>
        <line x1="30" x2="210" y1="110" y2="110" strokeWidth="1.2" />
        <text x="120" y="129" textAnchor="middle" fontSize={fit(bottom, 188, 12)} letterSpacing="1.6">
          {bottom}
        </text>
      </g>
    </svg>
  )
}

function Oval({ top, bottom, big }) {
  return (
    <svg viewBox="0 0 240 160" aria-hidden="true">
      <g filter="url(#ink-grain)">
        <ellipse cx="120" cy="80" rx="114" ry="74" fill="none" strokeWidth="4" />
        <ellipse cx="120" cy="80" rx="104" ry="64" fill="none" strokeWidth="1.2" />
        <text x="120" y="50" textAnchor="middle" fontSize={fit(top, 150, 13)} letterSpacing="1.8">
          {top}
        </text>
        <text x="120" y="94" textAnchor="middle" fontSize={fit(big, 176, 34, 0.6)}>
          {big}
        </text>
        <text x="120" y="121" textAnchor="middle" fontSize={fit(bottom, 140, 11)} letterSpacing="1.6">
          {bottom}
        </text>
      </g>
    </svg>
  )
}

const shapes = { circle: Circle, rect: Rect, oval: Oval }

export default function Stamp({ shape = 'circle', ink = 1, rot = 0, label, className = '', ...text }) {
  const [ref, inView] = useInView(0.5)
  const id = 'st' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const Shape = shapes[shape] ?? Circle
  const aria = label ?? [text.top, text.big, text.small, text.bottom].filter(Boolean).join(' · ')

  return (
    <span
      ref={ref}
      role="img"
      aria-label={aria}
      className={`stamp stamp--${shape}${inView ? ' is-in' : ''} ${className}`}
      style={{ '--rot': `${rot}deg`, '--ink': ink }}
    >
      <Shape id={id} {...text} />
    </span>
  )
}
