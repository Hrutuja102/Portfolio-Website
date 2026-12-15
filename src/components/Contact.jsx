import MandalaMark from './MandalaMark'
import { useState } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiCopy } from 'react-icons/fi'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('hrutujahpatil102@gmail.com')
      setStatus('Email copied')
    } catch {
      setStatus('Select the email address to copy it.')
    }
  }

  return (
    <section id="contact" className="pt-24 pb-12 bg-bg-secondary relative overflow-clip">
      
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          

          <div>
            <span className="text-sm font-semibold text-accent uppercase tracking-[0.2em] mb-3 block">
              Get In Touch
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Let's <span className="text-accent">Connect</span>
            </h2>
            
            <p className="text-white/70 leading-relaxed mb-10 max-w-[480px]">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. Let's create something amazing together.
            </p>

          </div>
          <div className="contact-details scroll-reveal">
            <MandalaMark pattern="fan" placement="closing"/>
            <div className="flex flex-col gap-6 mb-10">
              <a href="mailto:hrutujahpatil102@gmail.com" className="flex items-center gap-5 group w-fit">
                <div className="w-12 h-12 flex items-center justify-center bg-surface-card border border-border-subtle rounded-xl text-accent text-xl group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 shadow-sm">
                  <FiMail />
                </div>
                <div>
                  <span className="text-[0.75rem] text-white/50 uppercase tracking-wider block mb-0.5">Email</span>
                  <span className="text-[0.95rem] font-medium text-white/90 group-hover:text-accent transition-colors">hrutujahpatil102@gmail.com</span>
                </div>
              </a>

              <div className="copy-row"><button type="button" onClick={copyEmail}><FiCopy/> Copy email</button><span role="status">{status}</span></div>
            </div>

            <div className="flex gap-4">
              <a 
                aria-label="LinkedIn" href="https://www.linkedin.com/in/hrutuja-patil-404a17331"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-surface-card border border-border-subtle rounded-xl text-white/70 text-xl hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <FiLinkedin />
              </a>
              <a 
                aria-label="GitHub" href="https://github.com"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-surface-card border border-border-subtle rounded-xl text-white/70 text-xl hover:bg-[#333] hover:text-white hover:border-[#333] hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <FiGithub />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
