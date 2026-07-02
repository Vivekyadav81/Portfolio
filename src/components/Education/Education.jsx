import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Education.css'

const timeline = [
  {
    id: 'mca',
    year: '2025 – 2027 · Pursuing',
    title: 'MCA – Master of Computer Applications',
    institution: 'IFTM University, Moradabad',
    desc: 'Pursuing Master of Computer Applications with a focus on advanced computer science concepts, software engineering, and modern full-stack web technologies.',
    badge: 'Post-Graduation', active: true,
  },
  {
    id: 'bca',
    year: '2022 – 2025',
    title: 'BCA – Bachelor of Computer Applications',
    institution: 'Teerthanker Mahaveer University, Moradabad',
    desc: 'Completed BCA in Computer Science. Built a strong foundation in programming languages, databases, data structures, and web development principles.',
    badge: 'CGPA: 8.15/10', right: true,
  },
  {
    id: 'certs',
    year: 'Recent',
    title: 'Full Stack Web Development Certification',
    institution: 'VITAL SKILLS',
    desc: 'Completed a comprehensive Full Stack Web Development certification program, gaining practical experience with PHP, Laravel, JavaScript, and responsive design.',
    badge: 'Certified Developer',
  }
]

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section className="section education-section" id="education" ref={ref}>
      <div className="orb orb-edu" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">My Journey</span>
          <h2 className="section-title">Education &amp; <span className="gradient-text">Timeline</span></h2>
          <p className="section-subtitle">The academic path that shaped my technical foundation</p>
        </motion.div>

        <div className="timeline">
          <div className="timeline-line" />
          {timeline.map((item, i) => (
            <motion.div
              key={item.id}
              className={`tl-item ${item.right ? 'tl-right' : 'tl-left'}`}
              initial={{ opacity: 0, x: item.right ? 40 : -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
            >
              <div className={`tl-dot ${item.active ? 'tl-dot-active' : ''}`} />
              <div className={`tl-card glass-card ${item.active ? 'tl-card-active' : ''}`}>
                <span className="tl-year">{item.year}</span>
                <h3 className="tl-title">{item.title}</h3>
                <p className="tl-inst">{item.institution}</p>
                <p className="tl-desc">{item.desc}</p>
                <span className={`tl-badge ${item.active ? 'tl-badge-active' : ''}`}>{item.badge}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
