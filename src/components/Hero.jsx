import resumeUrl from '../../hrutuja_resume (4).pdf?url'
import { useInView } from 'react-intersection-observer'
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'
import Mandala from './Mandala'

export default function Hero() {
  const { ref, inView } = useInView()
  return <section id="home" ref={ref} className={inView ? 'cover in-view' : 'cover'}>
    <div className="cover-inner">
      <div className="intro">
        <div className="eyebrow"><i/>Hello, my name is</div>
        <h1><span>Hrutuja</span> <em>H. Patil</em></h1>
        <p className="role">Full Stack &amp; AI Developer <span>|</span> Aspiring Software Engineer</p>
        <p className="bio">Motivated engineering student passionate about building impactful digital solutions with web development, AI integration, and collaborative technical projects.</p>
        <div className="actions"><a href="#projects">View Projects <FiArrowUpRight/></a><a className="resume-link" href={resumeUrl} download="Hrutuja-Patil-Resume.pdf"><FiDownload/> Download résumé</a></div>
      </div>
      <div className="portrait-art">
        <Mandala className="portrait-halo"/>
        <div className="portrait-frame"><img src="/profile.webp" alt="Hrutuja H. Patil" fetchPriority="high"/></div>
        <span className="portrait-jewel" aria-hidden="true"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M12 2 Q13 10 21 12 Q13 14 12 22 Q11 14 3 12 Q11 10 12 2Z"/></svg></span>
      </div>
    </div>
  </section>
}
