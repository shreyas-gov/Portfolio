import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-card">
        <h2>About Me</h2>

        <p>
          I'm <strong>Shreyas Govalkar</strong>, a passionate React Developer,
          Frontend Developer, Full Stack enthusiast, and Guitarist from
          Vasai East.
        </p>

        <p>
          I enjoy building modern, responsive, and user-friendly web
          applications with clean UI/UX. I love learning new technologies,
          solving real-world problems, and creating impactful digital
          experiences.
        </p>

        <div className="about-info">
          <div>
            <h3>🎓 Education</h3>
            <p>Bhausaheb Vartak Polytechnic</p>
            <span>2026 – 2027</span>
          </div>

          <div>
            <h3>📍 Location</h3>
            <p>Vasai East, Maharashtra</p>
          </div>

          <div>
            <h3>💼 Focus</h3>
            <p>React • Frontend • Full Stack</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;