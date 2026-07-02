import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import './Skills.css'

const skillCategories = [
  {
    id: 'frameworks',
    icon: '</>',
    title: 'Languages & Frameworks',
    color: 'blue',
    skills: [
      { name: 'PHP', pct: 90, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Laravel', pct: 85, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg' },
      { name: 'JavaScript', pct: 85, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'HTML/CSS', pct: 90, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'Bootstrap', pct: 80, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    ]
  },
  {
    id: 'data',
    icon: '✦',
    title: 'Data & Architecture',
    color: 'purple',
    skills: [
      { name: 'MySQL', pct: 85, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'RESTful APIs', pct: 80, emoji: 'API' },
      { name: 'Modular Arch.', pct: 80, emoji: 'Ar' },
    ]
  },
  {
    id: 'devtools',
    icon: '⚙',
    title: 'Tools & Ecosystem',
    color: 'cyan',
    skills: [
      { name: 'Git / GitHub', pct: 85, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'VS Code', pct: 92, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Antigravity', pct: 85, emoji: 'Ag' },
    ]
  }
]

function SkillBar({ pct, inView }) {
  const barRef = useRef(null)
  useEffect(() => {
    if (inView && barRef.current) {
      barRef.current.style.width = pct + '%'
    }
  }, [inView, pct])

  return (
    <div className="skill-bar">
      <div className="skill-fill" ref={barRef} />
    </div>
  )
}

function SkillIcon({ skill }) {
  if (skill.vercel) return (
    <div className="skill-img-wrap">
      <svg viewBox="0 0 76 65" fill="white" width="22" height="22">
        <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
      </svg>
    </div>
  )
  if (skill.emoji) return (
    <div className="skill-img-wrap emoji-icon" style={{ background: 'linear-gradient(135deg,#f00,#f60)' }}>
      <span style={{ color: '#fff', fontWeight: 700, fontSize: '12px' }}>{skill.emoji}</span>
    </div>
  )
  return (
    <div className="skill-img-wrap">
      <img src={skill.img} alt={skill.name} className={skill.invert ? 'img-invert' : ''} loading="lazy" />
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section skills-section" id="skills" ref={ref}>
      <div className="orb orb-skills" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">What I Know</span>
          <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
          <p className="section-subtitle">Technologies I use to bring digital products to life</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.id}
              className={`skill-cat glass-card cat-${cat.color}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.15, duration: 0.6 }}
            >
              <div className="cat-header">
                <div className={`cat-icon-badge badge-${cat.color}`}>
                  <span className="cat-icon-char">{cat.icon}</span>
                </div>
                <h3 className="cat-title">{cat.title}</h3>
              </div>

              <div className="skill-list">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name} className="skill-row">
                    <div className="skill-meta">
                      <SkillIcon skill={skill} />
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.pct}%</span>
                    </div>
                    <SkillBar pct={skill.pct} inView={inView} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <motion.div
          className="badge-cloud"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {['PHP','Laravel','JavaScript','HTML5','CSS3','Bootstrap','MySQL','REST APIs','Git','GitHub','VS Code','Antigravity'].map((t, i) => (
            <motion.span
              key={t}
              className="tech-tag"
              whileHover={{ scale: 1.08, y: -3 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.05 }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
