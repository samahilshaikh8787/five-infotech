import { useEffect, useRef } from "react";
import "./MouseMove.css";

export default function MouseMove() {
  const ring = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let sx = x, sy = y, id;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      ring.current.style.opacity = 1;
    };

    // har frame mein dheere-dheere mouse ke peeche (smooth feel)
    const loop = () => {
      sx += (x - sx) * 0.08;
      sy += (y - sy) * 0.08;
      const root = document.documentElement.style;
      root.setProperty("--mx", (sx / window.innerWidth - 0.5).toFixed(4));
      root.setProperty("--my", (sy / window.innerHeight - 0.5).toFixed(4));
      ring.current.style.transform = `translate(${sx}px, ${sy}px)`;
      id = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move);
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(id);
    };
  }, []);

  return <div ref={ring} className="mm-ring" />;
}
