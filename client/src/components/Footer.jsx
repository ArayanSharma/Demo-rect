import React from 'react'
import { Link } from 'react-router-dom'
import '../index.css'



const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <h2 className="footer-logo">Demo</h2>
            <p className="footer-tagline">Building something awesome, one line at a time.</p>
            <div className="footer-socials">
              <a href="#" className="social-icon">𝕏</a>
              <a href="#" className="social-icon">in</a>
              <a href="#" className="social-icon">gh</a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-list">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/about" className="footer-link">About</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
              <li><Link to="/login" className="footer-link">Login</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-list">
              <li className="footer-contact-item">
                <span className="contact-icon">✉</span> demo@email.com
              </li>
              <li className="footer-contact-item">
                <span className="contact-icon">✆</span> +1 234 567 890
              </li>
              <li className="footer-contact-item">
                <span className="contact-icon">⚲</span> New York, USA
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Newsletter</h3>
            <p className="footer-newsletter-text">Get updates straight to your inbox.</p>
            <div className="footer-newsletter">
              <input type="email" placeholder="you@email.com" className="newsletter-input" />
              <button className="newsletter-btn">→</button>
            </div>
          </div>

        </div>

        <div className="footer-divider-wrapper">
          <hr className="footer-divider" />
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Demo. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer