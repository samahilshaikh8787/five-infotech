import { useState, useEffect } from "react";
import { Menu, X, Code, Smartphone, Globe, Database, Mail, MapPin, Check, Phone, ChevronLeft, ChevronRight } from "lucide-react";
import "./App.css";

const links = ["Home", "About", "Services", "Solutions", "FAQ", "Contact"];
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

      <footer>Â© {new Date().getFullYear()} Five Infotech. All rights reserved.</footer>
    </div>
  );
}
