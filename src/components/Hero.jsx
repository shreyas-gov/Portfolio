import "./Hero.css";
import profile from "../assets/images/profile.png";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hero-tag">👋 Hello, I'm</p>

        <h1>
          Shreyas <span>Govalkar</span>
        </h1>

        <h2>
          React Developer • Frontend Developer • Guitarist
        </h2>

        <p className="hero-desc">
          Passionate about building modern, responsive, and visually engaging
          web applications. I enjoy transforming ideas into interactive digital
          experiences with clean code and intuitive design.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>

          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="socials">
          <a
            href="https://github.com/shreyas-gov"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/shreyas-govalkar-56966230a"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="image-ring">
          <img src={profile} alt="Shreyas Govalkar" />
        </div>
      </div>

      <div className="scroll-down">
        <FaArrowDown />
      </div>
    </section>
  );
};

export default Hero;