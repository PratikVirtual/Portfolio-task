import React from "react";
import "../stylesheets/Home.css";
import profileImg from "../assets/image.png";

function Home() {
  return (
    <section className="manContainer">
      <div className="hero-text">
        <div className="hello-badge">Hello!</div>
        <h1>
          I’m <span className="highlight">Anish</span> 👋
        </h1>
        <p>
          UI/UX Designer, Front-End Developer & Thinker.
          <br />
          Based in India.
        </p>
        <div className="buttons">
          <a href="#" className="btn orange">
            Download CV
          </a>
          <a href="#" className="btn dark">
            Get in Touch!
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="circle-bg"></div>
        <img src={profileImg} alt="Anish Profile" />
      </div>
    </section>
  );
}

export default Home;
