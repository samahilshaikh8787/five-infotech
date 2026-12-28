import { useEffect, useRef, useState } from "react";
import "./Animations.css";

// Element screen par aaye to true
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

// 1. Scroll reveal
export function Reveal({ children }) {
  const [ref, seen] = useInView();
  return <div ref={ref} className={`fx-reveal ${seen ? "fx-in" : ""}`}>{children}</div>;
}

// 4. Typewriter
export function Typewriter({ words }) {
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

// 5. Number counter
export function Counter({ to, suffix = "" }) {
  const [ref, seen] = useInView();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let id, start;
    const step = (now) => {
      start ??= now;
      const p = Math.min((now - start) / 1500, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [seen, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

// 6. 3D tilt card
export function Tilt({ children, className = "" }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform =
      `perspective(700px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`;
  };
  return (
    <div className={`fx-tilt ${className}`} onMouseMove={move}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
      {children}
    </div>
  );
}

// 9. Infinite marquee
export function Marquee({ items }) {
  return (
    <div className="fx-marquee">
      <div className="fx-track">
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

// 10. Scroll progress bar
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div ref={ref} className="fx-progress" />;
}
