import React from 'react';
import '../stylesheets/Header.css'

function Header() {
  return (


<header class="navbar">
  <div class="logo">ANISH KUMAR SINHA</div>
  <nav class="nav-links">
    <a href="#home" className="active">Home</a>
    <a href="#about">About</a>
    <a href="#resume">Resume</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

  )
}

export default Header