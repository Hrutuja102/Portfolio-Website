import MandalaMark from './MandalaMark'
import { useRef, useEffect } from 'react'
import { subscribeScroll } from '../utils/scrollEngine'

export default function Experience() {
  const timeline = useRef(null)
  useEffect(() => {
    const el = timeline.current
    let elTop = 0
    let elHeight = 1
    let rows = []
    let lastState = { smoothY: window.scrollY, vh: window.innerHeight }

    function getTop(node) {
      let top = 0
      let cur = node
      while (cur) {
        top += cur.offsetTop
        if (cur.offsetParent) top += cur.offsetParent.clientTop
        cur = cur.offsetParent
      }
      return top
    }

    function measure() {
      elTop = getTop(el)
      elHeight = Math.max(1, el.offsetHeight)
      el.style.setProperty('--timeline-h', `${elHeight}px`)
      rows = Array.from(el.querySelectorAll('article')).map(row => ({
        row,
        offset: row.offsetTop + 20,
      }))
    }

    function update(state) {
      lastState = state
      const position = state.smoothY + state.vh * 0.72 - elTop
      const progress = Math.max(0, Math.min(1, position / elHeight))
      el.style.setProperty('--progress', progress.toFixed(4))
      for (const { row, offset } of rows) {
        row.classList.toggle('reached', offset <= position)
      }
    }

    measure()
    const observer = new ResizeObserver(() => {
      measure()
      update(lastState)
    })
    observer.observe(el)
    const unsubscribe = subscribeScroll(update)
    return () => {
      unsubscribe()
      observer.disconnect()
    }
  }, [])
  const experiences = [
    {
      role: 'Frontend AI Engineer Intern',
      company: 'FlyRank',
      date: 'Jul 2026 -- Present',
      type: 'experience',
      bullets: [
        'Developing responsive, AI-powered frontend interfaces using modern web technologies to enhance user experience.',
        'Integrating AI-driven features by collaborating with backend services and APIs to deliver scalable solutions.',
        'Building reusable UI components, optimizing performance, and ensuring responsive cross-platform compatibility.'
      ]
    },
    {
      role: 'Full Stack Web Development Intern',
      company: 'My Job Grow',
      date: 'May 2026 -- Jun 2026',
      type: 'experience',
      bullets: [
        'Built responsive and scalable web applications, strengthening practical knowledge of frontend and backend development through hands-on implementations.'
      ]
    },
    {
      role: 'B.E., Computer Science Engineering',
      company: 'K. K. Wagh Institute of Engineering Education & Research, Nashik',
      date: '2024 -- Present',
      type: 'education',
      bullets: [
        'Pursuing Bachelor of Engineering in Computer Science.',
        'HSC (Class XII): 80.33% (Matoshri Junior College, 2024)',
        'SSC (Class X): 89.00% (Nashik Cambridge School, 2022)'
      ]
    }
  ]

  return (
    <section id="experience" className="py-24 bg-bg-secondary relative">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-[0.2em] mb-3 block">
            My Journey
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Experience & <span className="text-accent">Education</span>
          </h2>
        </div>

        <div className="timeline" ref={timeline}>
          <span className="timeline-tip" aria-hidden="true"/>
          {experiences.map(item => <article key={item.role}>
            <span className="milestone" aria-hidden="true"><MandalaMark pattern="lotus" placement="milestone"/></span>
            <time>{item.date}</time>
            <div className="scroll-reveal">
              <h3>{item.role}</h3><h4>{item.company}</h4>
              <ul>{item.bullets.map((text, i) => <li key={text} style={{ '--i': i }}>{text}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  )
}
