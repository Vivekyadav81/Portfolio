import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Achievements.css'

const achievements = [
  { id:'a1', emoji:'🏆', title:'Code Quiz Hackathon Co-Organizer', desc:'Managed a team of 10 to conduct a successful intercollege hackathon; responsible for content curation and hosting.', year:'Hackathon', color:'blue' },
  { id:'a2', emoji:'🎓', title:'Full Stack Certified', desc:'Completed a comprehensive Full Stack Web Development certification through VITAL SKILLS.', year:'VITAL SKILLS', color:'purple' },
  { id:'a3', emoji:'🗣️', title:'Bilingual Communicator', desc:'Fluent in English and Hindi, enabling effective communication in diverse team environments.', year:'Languages', color:'blue' },
  { id:'a4', emoji:'🚀', title:'Open to Relocation', desc:'Actively seeking full-time roles and fully open to relocation for the right opportunity.', year:'Availability', color:'purple' },
  { id:'a5', emoji:'⭐', title:'MCA Student', desc:'Currently pursuing MCA at IFTM University, continuously expanding my technical knowledge base.', year:'2025–2027', color:'blue' },
  { id:'a6', emoji:'💻', title:'BCA Graduate', desc:'Graduated BCA from Teerthanker Mahaveer University with an excellent CGPA of 8.15/10.', year:'2022–2025', color:'purple' },
]

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section achievements-section" id="achievements" ref={ref}>
      <div className="orb orb-ach" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Milestones</span>
          <h2 className="section-title">Achievements &amp; <span className="gradient-text">Recognition</span></h2>
          <p className="section-subtitle">Certifications, competitions, and personal milestones</p>
        </motion.div>

        <div className="ach-grid">
          {achievements.map((a, i) => (
            <motion.div
              key={a.id}
              className={`ach-card glass-card ach-${a.color}`}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className={`ach-emoji-wrap ach-emoji-${a.color}`}>
                <span className="ach-emoji">{a.emoji}</span>
              </div>
              <div className="ach-body">
                <h3 className="ach-title">{a.title}</h3>
                <p className="ach-desc">{a.desc}</p>
                <span className="ach-year">{a.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
