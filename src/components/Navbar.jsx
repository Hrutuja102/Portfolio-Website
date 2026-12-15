import { useState, useEffect, useRef } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const panel = useRef(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href))
    let starts = []
    function update() {
      const index = starts.findLastIndex(top => top <= window.scrollY + 160)
      setActive(navItems[Math.max(0, index)].href)
    }
    function measure() {
      starts = sections.map(section => section.getBoundingClientRect().top + window.scrollY)
      update()
    }
    const observer = new ResizeObserver(measure)
    document.querySelectorAll('main > section').forEach(section => observer.observe(section))
    measure()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])
  return <nav className="folio-nav" aria-label="Primary">
    <a className="wordmark" href="#home" aria-label="Hrutuja, home">Hrutuja<span>.</span></a>
    <button type="button" className="menu-toggle" popoverTarget="nav-links" aria-controls="nav-links"
      aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'}>
      {open ? <HiX/> : <HiMenuAlt3/>}
    </button>
    <div ref={panel} id="nav-links" className="nav-links" popover="auto"
      onToggle={event => setOpen(event.currentTarget.matches(':popover-open'))}>
      {navItems.map(item => <a href={item.href} key={item.href}
        aria-current={active === item.href ? 'location' : undefined}
        onClick={() => panel.current?.hidePopover()}>{item.label}</a>)}
    </div>
  </nav>
}
