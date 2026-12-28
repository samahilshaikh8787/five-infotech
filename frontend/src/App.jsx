import { useState, useEffect, useRef } from "react";
import {
  Menu, X, Code, Smartphone, Globe, Database, ArrowRight,
  CheckCircle, Mail, Phone, MapPin, Monitor, ShieldCheck,
} from "lucide-react";
import "./App.css";

/* ---------- ANIMATION CSS ---------- */
const STYLES = `
.fx-reveal{opacity:0;transform:translateY(40px);transition:opacity .7s,transform .7s}
.fx-reveal.fx-in{opacity:1;transform:none}
.fx-gradient{background:linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6,#38bdf8);background-size:300% 100%;
  -webkit-background-clip:text;background-clip:text;animation:fx-grad 6s linear infinite}
@keyframes fx-grad{to{background-position:-300% 0}}
.fx-float{animation:fx-float 4s ease-in-out infinite}
@keyframes fx-float{50%{transform:translateY(-16px)}}
.fx-cursor{border-right:2px solid #38bdf8;margin-left:2px;animation:fx-blink .8s step-end infinite}
@keyframes fx-blink{50%{border-color:transparent}}
.fx-tilt{transition:transform .15s ease-out}
.fx-shine{position:relative;overflow:hidden}
.fx-shine::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg)}
.fx-shine:hover::after{left:125%;transition:left .7s}
@property --fx-angle{syntax:"<angle>";inherits:false;initial-value:0deg}
.fx-glow{border:2px solid transparent;border-radius:16px;
  background:linear-gradient(#0f1630,#0f1630) padding-box,
  conic-gradient(from var(--fx-angle),#1e293b,#38bdf8,#a78bfa,#1e293b) border-box;
  animation:fx-spin 4s linear infinite}
@keyframes fx-spin{to{--fx-angle:360deg}}
.fx-marquee{overflow:hidden;white-space:nowrap;padding:20px 0}
.fx-track{display:inline-flex;animation:fx-scroll 20s linear infinite}
.fx-track span{padding:0 2rem}
@keyframes fx-scroll{to{transform:translateX(-50%)}}
.fx-progress{position:fixed;top:0;left:0;height:4px;width:100%;z-index:9999;transform-origin:left;
  transform:scaleX(0);background:linear-gradient(90deg,#38bdf8,#a78bfa)}
.hero{position:relative}
.hero .hero-content,.hero .hero-visual{position:relative;z-index:1}
.hero .hero-content{translate:calc(var(--mx,0)*-20px) calc(var(--my,0)*-14px)}
.hero .glow{translate:calc(var(--mx,0)*-70px) calc(var(--my,0)*-50px)}
.hero .hacker-image{translate:calc(var(--mx,0)*40px) calc(var(--my,0)*28px)}
.hero .icon-one{translate:calc(var(--mx,0)*90px) calc(var(--my,0)*70px)}
.hero .icon-two{translate:calc(var(--mx,0)*-90px) calc(var(--my,0)*-70px)}
.mm-ring{position:fixed;top:0;left:0;width:32px;height:32px;margin:-16px 0 0 -16px;
  border:2px solid #38bdf8;border-radius:50%;pointer-events:none;opacity:0;z-index:9998}
@media (hover:none){.mm-ring{display:none}}
`;

/* ---------- ANIMATION COMPONENTS ---------- */
function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Reveal({ children }) {
  const [ref, seen] = useInView();
  return <div ref={ref} className={`fx-reveal ${seen ? "fx-in" : ""}`}>{children}</div>;
}

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [del, setDel] = useState(false);
  const word = words[i % words.length];
  useEffect(() => {
    const t = setTimeout(() => {
      if (!del && len === word.length) setDel(true);
      else if (del && len === 0) { setDel(false); setI(i + 1); }
      else setLen(len + (del ? -1 : 1));
    }, !del && len === word.length ? 1500 : del ? 50 : 100);
    return () => clearTimeout(t);
  }, [len, del, i, word]);
  return <span>{word.slice(0, len)}<span className="fx-cursor" /></span>;
}

function Counter({ to, suffix }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let id, start;
    const step = (now) => {
      start ??= now;
      const p = Math.min((now - start) / 1500, 1);
      setN(Math.round(to * p));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [seen, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Tilt({ children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform =
      `perspective(700px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`;
  };
  return (
    <div className="fx-tilt" onMouseMove={move}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
      {children}
    </div>
  );
}

function Effects() {
  const bar = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let sx = x, sy = y, id;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      ring.current.style.opacity = 1;
    };
    const loop = () => {
      sx += (x - sx) * 0.08;
      sy += (y - sy) * 0.08;
      const root = document.documentElement;
      root.style.setProperty("--mx", sx / window.innerWidth - 0.5);
      root.style.setProperty("--my", sy / window.innerHeight - 0.5);
      ring.current.style.transform = `translate(${sx}px, ${sy}px)`;
      const max = root.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      id = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <>
      <div ref={bar} className="fx-progress" />
      <div ref={ring} className="mm-ring" />
    </>
  );
}

function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -999, y: -999 };
    let dots = [], id;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const count = Math.min(90, Math.floor(canvas.width / 14));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
      }));
    };

    const line = (a, b, max) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      ctx.strokeStyle = `rgba(56,189,248,${1 - d / max})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(p.x, p.y, 2, 2);
        for (let j = i + 1; j < dots.length; j++) line(p, dots[j], 110);
        line(p, mouse, 180);
      });
      id = requestAnimationFrame(draw);
    };

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

/* ---------- DATA ---------- */
const services = [
  { icon: <Globe />, title: "Web Development", desc: "Modern, responsive and powerful websites for your business." },
  { icon: <Smartphone />, title: "App Development", desc: "Creative and user-friendly mobile applications." },
  { icon: <Code />, title: "Software Development", desc: "Custom software solutions for your business needs." },
  { icon: <Database />, title: "Database Solutions", desc: "Secure database management and data solutions." },
];

const projects = [
  { title: "Business Website", category: "Web Development", icon: <Monitor /> },
  { title: "Smart Mobile App", category: "App Development", icon: <Smartphone /> },
  { title: "Secure Portal", category: "Software Development", icon: <ShieldCheck /> },
];

const faqs = [
  ["What services does Five Infotech provide?", "We provide web development, app development, software development and database solutions."],
  ["Can you create a custom website?", "Yes! We can create websites according to your business needs."],
  ["Do you develop mobile applications?", "Yes, we provide mobile application development solutions."],
  ["How can I contact Five Infotech?", "You can contact us through the contact form available on this website."],
];

const links = ["Home", "About", "Services", "Projects", "FAQ"];

/* ---------- APP ---------- */
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const elements = document.querySelectorAll(".section, .service-card, .project-card");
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

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received!");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">
      <style>{STYLES}</style>
      <Effects />

      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span>F</span>ive Infotech
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={closeMenu}>{l}</a>
          ))}
          <a href="#contact" onClick={closeMenu} className="nav-btn">Contact Us</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <Particles />
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO FIVE INFOTECH</p>
          <h1>
            We Build{" "}
            <span className="fx-gradient" style={{ WebkitTextFillColor: "transparent" }}>Digital</span>
            <br />
            <Typewriter words={["Experiences", "Websites", "Mobile Apps", "Software"]} />
          </h1>
          <p className="hero-description">
            We create modern websites, mobile applications and innovative
            software solutions to help businesses grow in the digital world.
          </p>
          <div className="hero-buttons">
            <a href="#services" className="primary-btn fx-shine">
              Explore Services <ArrowRight size={18} />
            </a>
            <a href="#contact" className="secondary-btn">Contact Us</a>
          </div>
          <div className="hero-points">
            <span><CheckCircle size={16} /> Creative Ideas</span>
            <span><CheckCircle size={16} /> Modern Technology</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>
          <img src="/hacker.png" alt="Hacker working on a laptop" className="hacker-image fx-float" />
          <div className="floating-icon icon-one"><Code /></div>
          <div className="floating-icon icon-two"><Database /></div>
        </div>
      </section>

      <div className="fx-marquee">
        <div className="fx-track">
          {[...services, ...services].map((s, i) => <span key={i}>{s.title}</span>)}
        </div>
      </div>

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

      <section className="about section" id="about">
        <div className="section-heading">
          <p className="section-tag">ABOUT US</p>
          <h2>Turning Ideas Into <span>Reality</span></h2>
          <p>We believe technology can make life easier and businesses stronger.</p>
        </div>
        <div className="about-content">
          <div className="about-card">
            <div className="about-icon"><Code /></div>
            <h3>Who We Are</h3>
            <p>Five Infotech focuses on building useful digital products with modern technologies and creative thinking.</p>
          </div>
          <div className="about-card fx-glow">
            <div className="about-icon"><ShieldCheck /></div>
            <h3>Our Mission</h3>
            <p>Our mission is to provide reliable, secure and innovative technology solutions.</p>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <p className="section-tag">WHAT WE DO</p>
          <h2>Our <span>Services</span></h2>
          <p>Technology solutions designed for your growth.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <Tilt key={service.title}>
              <div className="service-card" style={{ height: "100%" }}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#contact">Learn More <ArrowRight size={16} /></a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <p className="section-tag">OUR WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <p>Some examples of the digital solutions we create.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <Tilt key={project.title}>
              <div className="project-card" style={{ height: "100%" }}>
                <div className="project-icon">{project.icon}</div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <a href="#contact">Discuss a Project <ArrowRight size={16} /></a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="faq section" id="faq">
        <div className="section-heading">
          <p className="section-tag">HAVE QUESTIONS?</p>
          <h2>Frequently Asked <span>Questions</span></h2>
          <p>Find answers to common questions about our services.</p>
        </div>
        <div className="faq-container">
          {faqs.map(([q, a]) => (
            <Reveal key={q}>
              <details className="faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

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
            <div className="contact-detail"><Mail /><span>hello@fiveinfotech.com</span></div>
            <div className="contact-detail"><Phone /><span>Contact us for phone details</span></div>
            <div className="contact-detail"><MapPin /><span>India</span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
            <button type="submit" className="primary-btn fx-shine">
              Send Message <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo"><span>F</span>ive Infotech</a>
        <p>Building the future with technology and innovation.</p>
        <div className="footer-links">
          {[...links, "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>
          ))}
        </div>
        <p className="copyright">© {new Date().getFullYear()} Five Infotech. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;