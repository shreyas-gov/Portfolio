import "./Contact.css";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-header">
        <p>GET IN TOUCH</p>
        <h2>Let's Connect</h2>
        <span>
          Whether it's a project, collaboration, internship, or just a tech
          discussion, I'd love to hear from you.
        </span>
      </div>

      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-info">
          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <div>
              <h3>Email</h3>
              <a href="mailto:shreyas.govalkar80@gmail.com">
                shreyas.govalkar80@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaGithub className="contact-icon" />
            <div>
              <h3>GitHub</h3>
              <a
                href="https://github.com/shreyas-gov"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/shreyas-gov
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaLinkedin className="contact-icon" />
            <div>
              <h3>LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/shreyas-govalkar-56966230a"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect with me
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <div>
              <h3>Location</h3>
              <p>Vasai East, Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <textarea
            rows="6"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">Send Message 🚀</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;