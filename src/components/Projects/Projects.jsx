import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Projects.css'

const projects = [
  {
    id: 'ecommerce',
    label: 'Academic Portal',
    title: 'Coaching Institute Website',
    desc: 'Engineered an academic portal featuring secure student registration, course enrollment modules, and a premium content access system for specialized coaching programs.',
    tags: ['React', 'Node', 'MySQL'],
    gradient: 'linear-gradient(135deg, #1a1a3e 0%, #0f0f2e 50%, #0a1628 100%)',
    accentColor: '#4f8ef7',
    illustration: 'ecommerce',
    demo: '#',
    github: 'https://github.com/Vivekyadav81',
  },
  {
    id: 'weather',
    label: 'Event Management',
    title: 'Event Organization Website',
    desc: 'Built an event management platform to showcase community gatherings with integrated registration workflows and secure payment methods for ticketed events.',
    tags: ['HTML', 'CSS', 'JS', 'PHP'],
    gradient: 'linear-gradient(135deg, #0d1b3e 0%, #1a0a3e 50%, #0d1b3e 100%)',
    accentColor: '#8b5cf6',
    illustration: 'weather',
    demo: '#',
    github: 'https://github.com/Vivekyadav81',
  },
  {
    id: 'portfolio',
    label: 'Corporate',
    title: 'Tech Startup Website',
    desc: 'Designed a responsive corporate landing page with high visual impact, featuring a modular CMS component for streamlined content updates and performance optimization.',
    tags: ['HTML', 'CSS', 'JS', 'PHP'],
    gradient: 'linear-gradient(135deg, #150d2e 0%, #0a1a3e 50%, #150d2e 100%)',
    accentColor: '#22d3ee',
    illustration: 'portfolio',
    demo: '#',
    github: 'https://github.com/Vivekyadav81',
  },
]

function ProjectIllustration({ type, accent }) {
  if (type === 'ecommerce') return (
    <div className="pi-wrap">
      <div className="pi-browser-bar"><span/><span/><span/></div>
      <div className="pi-ec-grid">
        {[0,1,2].map(i => (
          <div key={i} className="pi-ec-card" style={{ animationDelay: `${i * 0.3}s` }}>
            <div className="pi-ec-img" style={{ background: `linear-gradient(135deg, ${accent}33, ${accent}11)` }} />
            <div className="pi-ec-lines">
              <div className="pi-line long" /><div className="pi-line short" />
              <div className="pi-ec-price" style={{ color: accent }}>$29.99</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
  if (type === 'weather') return (
    <div className="pi-wrap">
      <div className="pi-browser-bar"><span/><span/><span/></div>
      <div className="pi-weather">
        <div className="pi-w-main">
          <div className="pi-w-icon">⛅</div>
          <div className="pi-w-temp" style={{ color: accent }}>24°C</div>
          <div className="pi-w-city">Mumbai</div>
        </div>
        <div className="pi-w-bars">
          {[40,65,30,80,55,45,70].map((h,i) => (
            <div key={i} className="pi-w-bar" style={{ height: `${h}%`, background: `${accent}88`, animationDelay: `${i*0.1}s` }} />
          ))}
        </div>
      </div>
    </div>
  )
  if (type === 'portfolio') return (
    <div className="pi-wrap">
      <div className="pi-browser-bar"><span/><span/><span/></div>
      <div className="pi-port">
        <div className="pi-p-hero">
          <div className="pi-p-name" style={{ background: `linear-gradient(90deg, ${accent}, #8b5cf6)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Vivek Kumar</div>
          <div className="pi-line" style={{ width: '70%', marginBottom: 6 }} />
          <div className="pi-p-btns">
            <div className="pi-p-btn" style={{ background: accent }} />
            <div className="pi-p-btn pi-p-btn-outline" style={{ borderColor: accent }} />
          </div>
        </div>
        <div className="pi-p-glow" style={{ background: `radial-gradient(circle, ${accent}44, transparent 70%)` }} />
      </div>
    </div>
  )
  return null
}

function TiltCard({ children, className }) {
  const cardRef = useRef(null)
  const handleMouseMove = (e) => {
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    const rotX = (-y / rect.height) * 10
    const rotY = (x / rect.width) * 10
    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`
  }
  const handleMouseLeave = () => {
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)'
  }
  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)' }}
    >
      {children}
    </div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section projects-section" id="projects" ref={ref}>
      <div className="orb orb-projects" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">What I've Built</span>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">A selection of my best work — crafted with care and modern technology</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
            >
              <TiltCard className="project-card glass-card">
                {/* Image */}
                <div className="project-img-wrap">
                  <div className="project-img" style={{ background: p.gradient }}>
                    <ProjectIllustration type={p.illustration} accent={p.accentColor} />
                  </div>
                  <div className="project-img-overlay">
                    <span className="project-label" style={{ background: `${p.accentColor}22`, borderColor: `${p.accentColor}44`, color: p.accentColor }}>
                      {p.label}
                    </span>
                  </div>
                  <div className="project-glow" style={{ background: `radial-gradient(ellipse at bottom, ${p.accentColor}20, transparent 70%)` }} />
                </div>

                {/* Info */}
                <div className="project-info">
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map(t => (
                      <span key={t} className="project-tag" style={{ '--tag-color': p.accentColor }}>{t}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a href={p.demo} className="btn-primary btn-sm-proj" style={{ background: `linear-gradient(135deg, ${p.accentColor}, #8b5cf6)` }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      Live Demo
                    </a>
                    <a href={p.github} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
