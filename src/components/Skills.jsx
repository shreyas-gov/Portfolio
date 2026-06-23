import "./Skills.css";

const skills = [
  "React",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Vite",
  "Git",
  "GitHub",
  "Supabase",
  "C Programming",
  "Responsive Design",
  "UI/UX"
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;