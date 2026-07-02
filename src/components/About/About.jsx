import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './About.css'

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.4,0,0.2,1] } }
}
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.4,0,0.2,1] } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4,0,0.2,1] } }
}

const details = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 14l9-5-9-5-9 5 9 5z"/>
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
      </svg>
    ),
    label: 'Education', value: 'MCA – Master of Computer Applications'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <circle cx="12" cy="11" r="3"/>
      </svg>
    ),
    label: 'Location', value: 'Moradabad, UP, India'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
      </svg>
    ),
    label: 'Focus', value: 'Full-Stack Development (Laravel & React)'
  },
]

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="orb orb-about-1" />
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <span className="section-tag">Who I Am</span>
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle">A passionate developer turning ideas into elegant digital experiences</p>
        </motion.div>

        <div className="about-grid">
          {/* Photo */}
          <motion.div
            className="about-photo-col"
            variants={fadeLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="photo-card glass-card">
              <div className="photo-frame">
                <div className="avatar-circle">
                  <span className="avatar-initials">VK</span>
                  <div className="avatar-ring r1" />
                  <div className="avatar-ring r2" />
                </div>
              </div>
              <div className="photo-meta">
                <p className="photo-name">Vivek Kumar</p>
                <p className="photo-role">Full-Stack Developer</p>
                <div className="photo-status">
                  <span className="status-green" />
                  Open to work
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="about-text-col"
            variants={fadeRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <h3 className="about-heading">
              Crafting the web,{' '}
              <span className="gradient-text">one pixel at a time.</span>
            </h3>
            <p className="about-body">
              I'm <strong>Vivek Kumar</strong>, a motivated Full-Stack Web Developer and current MCA student
              driven by the intersection of design and robust backend architecture. I believe great software
              should be scalable, high-performing, and user-centric.
            </p>
            <p className="about-body">
              With professional experience at Hatbaliya Technology, I specialise in building robust web
              applications using PHP, Laravel, and modern frontend tools. I am passionate about modular structures,
              clean architecture, and optimizing systems for seamless digital experiences.
            </p>

            <div className="about-details">
              {details.map((d, i) => (
                <motion.div
                  key={i}
                  className="detail-pill glass-card"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12 }}
                >
                  <div className="detail-icon">{d.icon}</div>
                  <div>
                    <span className="detail-label">{d.label}</span>
                    <span className="detail-value">{d.value}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="about-cta">
              <button
                className="btn-primary"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's Connect
              </button>
              <a href="#" className="btn-secondary" download>
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
