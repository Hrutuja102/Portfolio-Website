import MandalaMark from './MandalaMark'
import { FiExternalLink } from 'react-icons/fi'

const projects = [
    {
      name: 'AlgoNova',
      tagline: 'Advanced Algorithmic & Interview Preparation Platform',
      tech: ['React', 'Node.js', 'MongoDB', 'Monaco Editor'],
      image: '/project-algonova.webp',
      bullets: [
        'Engineered a full-stack platform featuring interactive DSA visualizers and a real-time coding environment.',
        'Integrated an AI-driven interview simulator with voice analysis, real-time code evaluation, and a System Design workspace.',
        'Designed a scalable backend with gamification (streaks, badges, leaderboards) and anti-cheat integrity scoring.'
      ]
    },
    {
      name: 'Authentify',
      tagline: 'AI Powered Certificate Verification Platform',
      tech: ['OCR', 'Blockchain', 'AI', 'React'],
      image: '/project-authentify.webp',
      bullets: [
        'Developed a secure credential verification platform utilizing OCR-based document processing to combat academic fraud.',
        'Leveraged blockchain concepts to ensure tamper-resistant credential validation.',
        'Hackathon Finalist project recognized for innovation and security.'
      ]
    },
    {
      name: 'Seva Setu',
      tagline: 'NGO Platform for Transparency & Access',
      tech: ['HTML', 'CSS', 'JavaScript'],
      image: '/project-sevasetu.webp',
      bullets: [
        'Developed a web platform to enhance transparency and streamline communication between NGOs, donors, and beneficiaries.',
        'Led frontend development and UI design, focusing on accessibility, usability, and efficient information management.'
      ]
    },
    {
      name: 'Guess The Number',
      tagline: 'Interactive Web-Based Game',
      tech: ['HTML', 'CSS', 'JavaScript'],
      image: null,
      bullets: [
        'Developed an interactive browser game with random number generation, input validation, and real-time score tracking.'
      ]
    }
  ]

function ProjectImage({ project }) {
  if (project.image) return <img src={project.image} alt={project.name} loading="lazy" decoding="async"/>
  return <div className="number-art" aria-hidden="true"><span>?</span></div>
}

export default function Projects() {
  return <section id="projects" className="project-exhibit">
    <div className="max-w-[1200px] mx-auto">
      <header className="exhibit-heading art-heading">
        <MandalaMark pattern="compass" placement="index"/>
        <p className="eyebrow">Portfolio</p>
        <h2>Featured <span>Projects</span></h2>
      </header>
      <div className="exhibit-chapters">
          {projects.map(project => <article key={project.name} className="project-chapter">
            <div className="chapter-image"><ProjectImage project={project}/></div>
            <div className="chapter-copy scroll-reveal">
              <h3>{project.name}</h3><p className="chapter-tagline">{project.tagline}</p>
              <div className="chapter-tech">{project.tech.map((t, i) => <span key={t} style={{ '--i': i }}>{t}</span>)}</div>
              <ul>{project.bullets.map((text, i) => <li key={text} style={{ '--i': i }}>{text}</li>)}</ul>
              <a className="chapter-link" href="#" onClick={e => e.preventDefault()}>View Project <FiExternalLink/></a>
            </div>
          </article>)}
      </div>
    </div>
  </section>
}
