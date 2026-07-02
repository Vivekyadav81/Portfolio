import { motion } from 'framer-motion'
import './Footer.css'

const navLinks = ['About','Skills','Projects','Education','Achievements','Contact']

export default function Footer() {
  const scroll = (id) => document.querySelector(`#${id.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-vk">VK</span>
              <span className="footer-logo-dot" />
            </div>
            <p className="footer-name">Vivek Kumar</p>
            <p className="footer-role">Frontend Developer & IT Student</p>
            <p className="footer-tagline">Building the web, pixel by pixel.</p>
          </div>

          <nav className="footer-nav">
            <p className="footer-nav-heading">Navigation</p>
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="footer-link"
                onClick={(e) => { e.preventDefault(); scroll(l) }}>
                {l}
              </a>
            ))}
          </nav>

          <div className="footer-contact-col">
            <p className="footer-nav-heading">Get in Touch</p>
            <a href="https://wa.me/916397191095" className="footer-link" target="_blank" rel="noopener noreferrer">+91 6397191095</a>
            <a href="mailto:vivekyadav63971@gmail.com" className="footer-link">vivekyadav63971@gmail.com</a>
            <div className="footer-socials">
              <a href="https://github.com/Vivekyadav81" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/vivek-kumar-140417259/" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://wa.me/916397191095" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Vivek Kumar. Crafted with <span className="heart">❤️</span> &amp; code.</p>
          <p className="footer-stack">"First, solve the problem. Then, write the code."</p>
        </div>
      </div>
    </footer>
  )
}
