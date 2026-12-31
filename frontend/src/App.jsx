import { useState, useEffect, useRef } from "react";
import { Menu, X, Code, Smartphone, Globe, Database, Mail, MapPin, Check, Phone, ChevronLeft, ChevronRight, Users, Cpu, Headset } from "lucide-react";
import "./App.css";

const links = ["Home", "About", "Services", "Stats", "Solutions", "FAQ", "Contact"];
const EMAIL = "hello@fiveinfotech.com";
const PHONE = "+91 XXXXX XXXXX"; // apna asli number likhiye
const points = ["Custom Solutions", "Friendly Support", "Modern Technology", "Clear Communication"];

// apni photos frontend/public folder mein rakhiye
const slides = [
  { image: "/hacker.png.jpeg", title: "Turning Your Ideas Into Digital Products" },
];

const services = [
  [Globe, "Web Development", "Modern, responsive and reliable websites for your business."],
  [Smartphone, "App Development", "User-friendly mobile applications for your customers."],
  [Code, "Software Development", "Custom software built around the way you work."],
  [Database, "Database Solutions", "Secure database design and data management."],
];

const solutions = [
  ["Business Websites", "Present your company clearly and collect enquiries online."],
  ["Mobile Apps", "Reach your customers on their phones."],
  ["Secure Portals", "Give your team and clients safe access to information."],
];

const faqs = [
  ["What services do you provide?", "Web, app and software development, and database solutions."],
  ["Can you create a custom website?", "Yes, we build websites around your business needs."],
  ["How can I contact you?", "Use the contact form or send us an email."],
];

function Section({ id, title, text, alt, children }) {
  return (
    <section id={id} className={alt ? "block alt" : "block"}>
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        {children}
      </div>
    </section>
  );
}

const stats = [
  [Code, 25, "+", "Projects Completed", "Creative digital solutions"],
  [Users, 15, "+", "Happy Clients", "Building strong relationships"],
  [Cpu, 10, "+", "Technologies", "Modern technology stack"],
  [Headset, 24, "/7", "Support", "Always here to help"],
];

function Counter({ end, suffix }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let n = 0;
      timer = setInterval(() => {
        n += 1;
        setCount(n);
        if (n >= end) clearInterval(timer);
      }, 1500 / end);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [end]);

  return <strong ref={ref}>{count}{suffix}</strong>;
}

export default function App() {
  const [open, setOpen] = useState(false);

  const [slide, setSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const move = (n) => setSlide((i) => (i + n + slides.length) % slides.length);

  useEffect(() => {
    const t = setTimeout(() => move(1), 5000);
    return () => clearTimeout(t);
  }, [slide]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="website">
      <header className={scrolled || open ? "navbar solid" : "navbar"}>
        <div className="wrap nav-row">
          <a href="#home" className="logo">Five Infotech</a>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav-links open" : "nav-links"}>
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        {slides.map((s, i) => (
          <div key={s.image} className={i === slide ? "slide show" : "slide"}
            style={{ backgroundImage: `linear-gradient(#0b1f3ab3, #0b1f3ab3), url(${s.image})` }} />
        ))}
        <div className="hero-text">
          <p className="tag">CREATIVE &amp; INNOVATIVE</p>
          <h1>{slides[slide].title}</h1>
          <a href="#about" className="btn">Learn More</a>
          <a href="#contact" className="btn outline">Contact Us</a>
        </div>
        {slides.length > 1 && (
          <>
            <button className="arrow left" onClick={() => move(-1)} aria-label="Previous slide"><ChevronLeft size={44} /></button>
            <button className="arrow right" onClick={() => move(1)} aria-label="Next slide"><ChevronRight size={44} /></button>
          </>
        )}
      </section>
<section className="process">
  <style>{`
    .process{padding:70px 24px;text-align:center;background:#fff}
    .process-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;max-width:1100px;margin:36px auto 0}
    .step{padding:32px 20px;border-radius:16px;background:#f0f9ff;border-bottom:4px solid #06b6d4;transition:.3s}
    .step:hover{transform:translateY(-8px);box-shadow:0 14px 30px #0284c733}
    .step b{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 16px;border-radius:50%;color:#fff;font-size:22px;background:linear-gradient(135deg,#0284c7,#22d3ee)}
  `}</style>
  <h2>How We Work</h2>
  <p>Four simple steps from idea to launch.</p>
  <div className="process-grid">
    {[
      ["Discuss", "We understand your idea and needs."],
      ["Design", "We plan the look and features."],
      ["Develop", "We build and test your product."],
      ["Deliver", "We launch it and support you."],
    ].map(([title, text], i) => (
      <div className="step" key={title}>
        <b>{i + 1}</b>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    ))}
  </div>
</section>
      <Section id="about" title="About Us" text="We believe technology should make business simpler.">
        <div className="grid two">
          <div className="card"><h3>Who We Are</h3><p>Five Infotech builds useful digital products with modern technologies and practical thinking.</p></div>
          <div className="card"><h3>Our Mission</h3><p>To provide reliable, secure and innovative technology solutions.</p></div>
        </div>
        <div className="about-more">
          <p>At Five Infotech, we build technology solutions that help businesses work better online. We listen to your needs and create products that are simple, secure and useful.</p>
          <ul className="points">
            {points.map((p) => <li key={p}><Check size={22} />{p}</li>)}
          </ul>
          <div className="call">
            <span className="call-icon"><Phone /></span>
            <div>
              <strong>Call to ask any question</strong>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
            </div>
          </div>
          <a href="#contact" className="btn">Learn More</a>
        </div>
      </Section>

      <Section id="services" title="Our Services" text="Everything you need to take your business online." alt>
        <div className="grid four">
          {services.map(([Icon, title, desc]) => (
            <div className="card" key={title}><Icon className="icon" size={32} /><h3>{title}</h3><p>{desc}</p></div>
          ))}
        </div>
      </Section>

      <section id="stats" className="stats-box">
        <style>{`
          .stats-box{padding:80px 24px;text-align:center;scroll-margin-top:72px;color:#cbd5e1;background:linear-gradient(135deg,#0b1f3a,#0e4a6e)}
          .website .stats-box h2{color:#fff;font-size:34px}
          .stats-tag{color:#22d3ee;font-weight:700;letter-spacing:2px;margin:0 0 8px}
          .stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;max-width:1100px;margin:40px auto 0}
          .stat-card{padding:36px 24px;border-radius:16px;background:#ffffff12;border:1px solid #ffffff2e;transition:.3s}
          .stat-card:hover{transform:translateY(-10px);border-color:#22d3ee;box-shadow:0 16px 32px #0006}
          .stat-card svg{color:#22d3ee}
          .stat-card strong{display:block;font-size:52px;color:#22d3ee}
          .website .stat-card h3{color:#fff}
        `}</style>
        <p className="stats-tag">OUR ACHIEVEMENTS</p>
        <h2>Growing With Innovation</h2>
        <p>We turn ideas into powerful digital solutions.</p>
        <div className="stats-grid">
          {stats.map(([Icon, end, suffix, title, text]) => (
            <div className="stat-card" key={title}>
              <Icon size={35} />
              <Counter end={end} suffix={suffix} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <Section id="solutions" title="What We Build" text="Solutions for common business needs.">
        <div className="grid three">
          {solutions.map(([title, desc]) => (
            <div className="card" key={title}><h3>{title}</h3><p>{desc}</p></div>
          ))}
        </div>
      </Section>

      <Section id="faq" title="Frequently Asked Questions" text="Quick answers about our work." alt>
        <div className="narrow">
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact Us" text="Tell us about your project.">
        <form className="narrow form" onSubmit={send}>
          <input name="name" placeholder="Your Name" required />
          <input name="email" type="email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required />
          <button className="btn" type="submit">Send Email</button>
          <p><Mail size={16} /> {EMAIL} &nbsp; <MapPin size={16} /> India</p>
        </form>
      </Section>

      <footer>© {new Date().getFullYear()} Five Infotech. All rights reserved.</footer>
    </div>
  );
}