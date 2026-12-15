import MandalaMark from './MandalaMark'
import { FaCode, FaReact, FaNodeJs, FaJava, FaCss3Alt, FaDatabase, FaBrain, FaTools } from 'react-icons/fa'
import { SiJavascript, SiPython, SiCplusplus, SiHtml5, SiExpress, SiMysql, SiPostgresql, SiGit, SiGithub } from 'react-icons/si'

const logos = { C:FaCode, 'C++':SiCplusplus, Java:FaJava, Python:SiPython, JavaScript:SiJavascript, HTML:SiHtml5, CSS:FaCss3Alt, React:FaReact, 'Node.js':FaNodeJs, 'Express.js':SiExpress, MySQL:SiMysql, PostgreSQL:SiPostgresql, Git:SiGit, GitHub:SiGithub }
function highlight(event) {
  if (event.pointerType !== 'mouse') return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--x', (event.clientX - rect.left) / rect.width * 100 + '%')
  el.style.setProperty('--y', (event.clientY - rect.top) / rect.height * 100 + '%')
}
export default function Skills() {

  const skillGroups = [
    {
      title: 'Programming Languages',
      icon: <FaCode />,
      skills: ['C', 'C++', 'Java', 'Python', 'JavaScript']
    },
    {
      title: 'Web Development',
      icon: <FaReact />,
      skills: ['HTML', 'CSS', 'React', 'Node.js', 'Express.js']
    },
    {
      title: 'AI & Data Science',
      icon: <FaBrain />,
      skills: ['Generative AI', 'Prompt Engineering', 'GPT Models', 'Machine Learning', 'Scikit-learn']
    },
    {
      title: 'Databases & Tools',
      icon: <FaDatabase />,
      skills: ['MySQL', 'PostgreSQL', 'Git', 'GitHub', 'MATLAB', 'VS Code']
    }
  ]

  return (
    <section id="skills" className="py-24 bg-bg-primary relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="art-heading text-center mb-16">
          <MandalaMark pattern="compass" placement="seal"/>
          <span className="text-sm font-semibold text-accent uppercase tracking-[0.2em] mb-3 block">
            What I Do
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <p className="text-white/60 max-w-[600px] mx-auto">
            A comprehensive overview of my technical expertise, programming languages, and tools.
          </p>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillGroups.map((group, index) => (
            <div 
              key={index}
              onPointerMove={highlight}
              className="scroll-reveal bg-surface-card border border-border-subtle rounded-2xl p-8 text-center transition-[background-color,border-color,box-shadow,transform] duration-300 hover:-translate-y-2 hover:border-border-accent hover:shadow-[0_0_30px_rgba(157,78,221,0.2)] relative overflow-hidden group"
            >
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-accent/15 rounded-2xl text-accent text-3xl">
                  {group.icon}
                </div>
                <h3 className="font-heading text-lg font-semibold mb-4 text-white">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {group.skills.map((skill, i) => {
                    const Icon = logos[skill] || (group.title === "AI & Data Science" ? FaBrain : FaTools)
                    return (
                    <span 
                      key={i}
                      style={{ '--i': i }}
                      className="skill-pill text-xs font-medium px-3 py-1.5 bg-accent/10 border border-border-subtle rounded-full text-white/80 group-hover:bg-accent/20 group-hover:border-border-accent transition-colors duration-300"
                    >
                      <Icon aria-hidden="true" /> {skill}
                    </span>
                  )})}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
