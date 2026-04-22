import React from 'react'
import { Link } from 'react-router-dom'
import '../index.css'

const Header = () => {
  return (
    <div className="header">
      <h1 className="header-logo">Demo</h1>
      <nav className="header-nav">
        <Link to="/" className="header-link">Home</Link>
        <Link to="/about" className="header-link">About</Link>
        <Link to="/contact" className="header-link">Contact</Link>
      </nav>
      <Link to="/login" className="header-btn">Login</Link>
    </div>
  )
}

export default Header