import { useId } from 'react'
import { useInView } from 'react-intersection-observer'

const patterns = {
  lotus: {
    count: 12,
    outline: 'M0 -9 C-3 -20 -18 -28 -10 -39 Q-4 -41 0 -51 Q4 -41 10 -39 C18 -28 3 -20 0 -9Z',
    detail: 'M0 -18 Q-12 -32 0 -44 Q12 -32 0 -18Z',
  },
  compass: {
    count: 8,
    outline: 'M0 -10 L-10 -29 L0 -53 L10 -29Z',
    detail: 'M0 -15 L0 -47 M-7 -29 L0 -24 L7 -29',
  },
  lace: {
    count: 16,
    outline: 'M0 -12 C-18 -31 -10 -46 0 -50 C10 -46 18 -31 0 -12Z',
    detail: 'M0 -22 C-8 -33 -7 -40 0 -45 C7 -40 8 -33 0 -22Z',
  },
  fan: {
    count: 10,
    outline: 'M0 -11 C-1 -21 -14 -31 -12 -40 Q-9 -49 0 -51 Q9 -49 12 -40 C14 -31 1 -21 0 -11Z',
    detail: 'M0 -20 Q-13 -38 0 -46 Q13 -38 0 -20Z M0 -28 Q-5 -39 0 -41 Q5 -39 0 -28Z',
  },
}

export default function MandalaMark({ pattern, placement }) {
  const id = useId()
  const { ref, inView } = useInView()
  const { count, outline, detail } = patterns[pattern]

  return <span ref={ref} data-visible={inView} className={`mandala-mark mark-${placement}`} aria-hidden="true">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" strokeWidth=".85" focusable="false">
      <defs>
        <clipPath id={`${id}-rim`}><circle r="55.5"/></clipPath>
        <g id={id}>
          <path d={outline} fill="currentColor" fillOpacity=".045"/>
          <path d={detail} opacity=".85"/>
          <circle cy="-54" r="1.1" fill="currentColor"/>
        </g>
      </defs>
      <g className="mandala-scroll">
        <g className="mandala-wheel">
          <g clipPath={`url(#${id}-rim)`}>
            {Array.from({length:count}, (_, i) =>
              <use key={i} href={`#${id}`} transform={`rotate(${i * 360 / count})`}/>)}
          </g>
          <circle r="55.7" opacity=".55"/><circle r="58.3" opacity=".35" strokeDasharray=".8 2.5"/>
          <circle r="9"/><circle r="5" fill="currentColor" fillOpacity=".16"/>
        </g>
      </g>
    </svg>
  </span>
}
