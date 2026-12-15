import MandalaMark from './MandalaMark'

const details = [
  ['Role', 'Full Stack Developer'],
  ['Education', 'B.E. Computer Science'],
  ['Experience', 'Frontend AI Intern'],
]

export default function About() {
  return (
    <section id="about" className="bg-bg-secondary" aria-labelledby="about-title">
      <div className="max-w-[1200px] mx-auto">
        <header className="art-heading">
          <MandalaMark pattern="fan" placement="signature"/>
          <p className="eyebrow mb-3">Discover</p>
          <h2 id="about-title">About <span className="text-accent">me</span></h2>
        </header>
        <div className="about-layout">
          <div className="about-bio scroll-reveal">
            <h3>I develop impactful digital solutions.</h3>
            <p>I am a motivated and detail-oriented engineering student with strong analytical,
              teamwork, and leadership skills. I am currently pursuing my B.E. in Computer Science
              Engineering at K. K. Wagh Institute of Engineering Education & Research, Nashik.
              My passion lies in Full Stack Development and AI integration.</p>
          </div>
          <dl className="about-details">
            {details.map(([label, value]) => (
              <div className="scroll-reveal" key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
