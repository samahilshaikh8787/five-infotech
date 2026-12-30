import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Code,
  Smartphone,
  Globe,
  Database,
  ArrowRight,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import "./App.css";
import {
  Reveal,
  Typewriter,
  Counter,
  Tilt,
  Marquee,
  ScrollProgress,
} from "./Animations";
import MouseMove from "./MouseMove";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const elements = document.querySelectorAll(
      ".section, .service-card, .project-card"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Globe />,
      title: "Web Development",
      desc: "Modern, responsive and powerful websites for your business.",
    },
    {
      icon: <Smartphone />,
      title: "App Development",
      desc: "Creative and user-friendly mobile applications.",
    },
    {
      icon: <Code />,
      title: "Software Development",
      desc: "Custom software solutions for your business needs.",
    },
    {
      icon: <Database />,
      title: "Database Solutions",
      desc: "Secure database management and data solutions.",
    },
  ];

  const projects = [
    {
      title: "Business Website",
      category: "Web Development",
      icon: <Monitor />,
    },
    {
      title: "Smart Mobile App",
      category: "App Development",
      icon: <Smartphone />,
    },
    {
      title: "Secure Portal",
      category: "Software Development",
      icon: <ShieldCheck />,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received!");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      {/* 10. Scroll progress bar */}
      <ScrollProgress />
      <MouseMove />

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span>F</span>ive Infotech
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu} className="nav-btn">
            Contact Us
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO FIVE INFOTECH</p>

          <h1>
            We Build{" "}
            <span
              className="fx-gradient"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              Digital
            </span>
            <br />
            <Typewriter
              words={["Experiences", "Websites", "Mobile Apps", "Software"]}
            />
          </h1>

          <p className="hero-description">
            We create modern websites, mobile applications and
            innovative software solutions to help businesses grow
            in the digital world.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn fx-shine">
              Explore Services <ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Us
            </a>
          </div>

          <div className="hero-points">
            <span><CheckCircle size={16} /> Creative Ideas</span>
            <span><CheckCircle size={16} /> Modern Technology</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>

          <img
            src="/hacker.png"
            alt="Hacker working on a laptop"
            className="hacker-image fx-float"
          />

          <div className="floating-icon icon-one">
            <Code />
          </div>

          <div className="floating-icon icon-two">
            <Database />
          </div>
        </div>
      </section>

      {/* 9. Marquee */}
      <div style={{ padding: "20px 0" }}>
        <Marquee
          items={[
            "Web Development",
            "App Development",
            "Software Development",
            "Database Solutions",
          ]}
        />
      </div>

      {/* STATS SECTION */}
      <section className="stats section">
        <div className="stat-item">
          <h2><Counter to={100} suffix="%" /></h2>
          <p>Creative Solutions</p>
        </div>

        <div className="stat-item">
          <h2>24/7</h2>
          <p>Digital Support</p>
        </div>

        <div className="stat-item">
          <h2><Counter to={100} suffix="+" /></h2>
          <p>Ideas & Possibilities</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <div className="section-heading">
          <p className="section-tag">ABOUT US</p>
          <h2>Turning Ideas Into <span>Reality</span></h2>
          <p>
            We believe technology can make life easier and
            businesses stronger.
          </p>
        </div>

        <div className="about-content">
          <div className="about-card">
            <div className="about-icon"><Code /></div>
            <h3>Who We Are</h3>
            <p>
              Five Infotech focuses on building useful digital
              products with modern technologies and creative thinking.
            </p>
          </div>

          <div className="about-card fx-glow">
            <div className="about-icon"><ShieldCheck /></div>
            <h3>Our Mission</h3>
            <p>
              Our mission is to provide reliable, secure and
              innovative technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services section" id="services">
        <div className="section-heading">
          <p className="section-tag">WHAT WE DO</p>
          <h2>Our <span>Services</span></h2>
          <p>Technology solutions designed for your growth.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <Tilt key={index}>
              <div className="service-card" style={{ height: "100%" }}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#contact">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects section" id="projects">
        <div className="section-heading">
          <p className="section-tag">OUR WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p>Some examples of the digital solutions we create.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Tilt key={index}>
              <div className="project-card" style={{ height: "100%" }}>
                <div className="project-icon">{project.icon}</div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <a href="#contact">
                  Discuss a Project <ArrowRight size={16} />
                </a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq section" id="faq">
        <div className="section-heading">
          <p className="section-tag">HAVE QUESTIONS?</p>
          <h2>Frequently Asked <span>Questions</span></h2>
          <p>Find answers to common questions about our services.</p>
        </div>

        <div className="faq-container">
          <Reveal>
            <details className="faq-item">
              <summary>What services does Five Infotech provide?</summary>
              <p>
                We provide web development, app development,
                software development and database solutions.
              </p>
            </details>
          </Reveal>

          <Reveal>
            <details className="faq-item">
              <summary>Can you create a custom website?</summary>
              <p>
                Yes! We can create websites according to your
                business needs.
              </p>
            </details>
          </Reveal>

          <Reveal>
            <details className="faq-item">
              <summary>Do you develop mobile applications?</summary>
              <p>
                Yes, we provide mobile application development solutions.
              </p>
            </details>
          </Reveal>

          <Reveal>
            <details className="faq-item">
              <summary>How can I contact Five Infotech?</summary>
              <p>
                You can contact us through the contact form
                available on this website.
              </p>
            </details>
          </Reveal>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section" id="contact">
        <div className="section-heading">
          <p className="section-tag">GET IN TOUCH</p>
          <h2>Let's Build Something <span>Great</span></h2>
          <p>Have an idea? Let's discuss your next project.</p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>We would love to hear from you.</p>

            <div className="contact-detail">
              <Mail />
              <span>hello@fiveinfotech.com</span>
            </div>

            <div className="contact-detail">
              <Phone />
              <span>Contact us for phone details</span>
            </div>

            <div className="contact-detail">
              <MapPin />
              <span>India</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="primary-btn fx-shine">
              Send Message <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <span>F</span>ive Infotech
        </a>

        <p>
          Building the future with technology and innovation.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Five Infotech. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
