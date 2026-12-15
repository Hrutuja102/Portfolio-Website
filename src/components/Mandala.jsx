import { useId } from 'react'

export default function Mandala({ className = '' }) {
  const id = useId()
  const ring = (name, count, offset = 0) => Array.from({ length: count }, (_, i) =>
    <use key={i} href={`#${id}-${name}`} transform={`rotate(${offset + i * 360 / count})`} />)
  return <svg className={className} viewBox="-250 -250 500 500" fill="none" stroke="currentColor" strokeWidth=".85" aria-hidden="true">
    <defs>
      <clipPath id={`${id}-rim`}><circle r="227"/></clipPath>
      <g id={`${id}-lotus`}>
        <path d="M0 -142 Q-31 -166 -21 -189 Q-9 -194 0 -218 Q9 -194 21 -189 Q31 -166 0 -142Z" />
        <path d="M0 -151 Q-22 -170 -17 -184 Q-6 -191 0 -207 Q6 -191 17 -184 Q22 -170 0 -151Z M0 -158 Q-12 -175 0 -195 Q12 -175 0 -158Z" />
        <circle cy="-220" r="1.8" fill="currentColor" />
      </g>
      <g id={`${id}-leaf`}><path d="M0 -154 Q-23 -187 0 -226 Q23 -187 0 -154Z M0 -173 Q-10 -193 0 -214 Q10 -193 0 -173Z" /></g>
      <g id={`${id}-bead`}><path d="M0 -230v3"/><circle cy="-234" r="1" fill="currentColor"/></g>
    </defs>
    <g className="mandala-scroll">
      <g className="mandala-wheel">
        <g clipPath={`url(#${id}-rim)`}>
          <g opacity=".65">{ring('leaf',20,9)}</g>
          {ring('lotus',20)}
        </g>
        {[143,148,224,229,239].map(r => <circle key={r} r={r} opacity=".57"/>)}
        {ring('bead',100)}
      </g>
    </g>
  </svg>
}
