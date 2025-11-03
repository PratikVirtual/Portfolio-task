import React from "react";
import "../stylesheets/About.css";
import handImg from "../assets/hand.png"; 
// import Header from "../components/Header";

function About() {
  return (
    <>
      {/* ===== NAVBAR ===== */}
      <header className="navbar">
        <div className="logo">ANISH KUMAR SINHA</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about" className="active">About</a>
          <a href="#resume">Resume</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* <Header/>  */}

      {/* ===== ABOUT SECTION ===== */}
      <section className="about-section">
        <div className="left-side">
          <img src={handImg} alt="Pointing Hand" className="hand-img" />
        

          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
          </div>
          <div className="blob yellow"></div>
        </div>

        <div className="about-text">
          <h2>
            <span className="highlight">T</span>his is it. ;)
          </h2>
          <hr />
          <p>
            Anish Kr. Sinha is an Indian <strong>UI/UX Designer & Front End Developer</strong> with
            a passion for designing beautiful and functional user experiences. Typically, he’s
            driven & permanently curious. He’s obsessed with designing things and even more
            obsessed with creating cool & clean stuff for the web and mobile. He has been in the
            business of creating since he hung his first painting on the wall when he was 11.
          </p>

          <p>
            He holds a <strong>bachelor degree in Computer Applications.</strong> During his
            graduation, he has been actively involved in the web design community for the last 3
            years. He has designed websites for small businesses, events, nonprofits and more.
            Currently he’s based in Bihar, India. Where he’s working as an independent creative.
          </p>

          <p>
            His interests, however, extend beyond the web and he loves helping people with branding
            and print design. He even loves designing <strong>3D floor plan.</strong>
          </p>

          <p>
            When he’s not designing, he’s probably hanging out with his girlfriend, watching
            series, sketching or messing around on something inspired by YouTube tutorials.
          </p>
        </div>

        <div className="right-blobs">
          <div className="blob yellow big"></div>
          <div className="blob gray"></div>
        </div>
      </section>
    </>
  );
}

export default About;


