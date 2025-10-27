import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <nav>
      <div className="logo">MyReactApp</div>
      <ul>
        <li>Home</li>
        <li>Projects</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <button>Login</button>
    </nav>
  )
}

export default Navbar
