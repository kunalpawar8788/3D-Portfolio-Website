import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXYZ";

/**
 * Cycles through phrases with a "decoding" glitch, like a model streaming tokens.
 * Screen readers get the static list via the visually hidden text.
 */
const ScrambleText = ({ phrases, interval = 2800, className = "" }) => {
  const [text, setText] = useState(phrases[0]);
  const frame = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let index = 0;
    let raf;

    const scrambleTo = (target) => {
      const from = text;
      const length = Math.max(from.length, target.length);
      const queue = Array.from({ length }, (_, i) => ({
        to: target[i] || "",
        start: Math.floor(Math.random() * 14),
        end: 14 + Math.floor(Math.random() * 18),
      }));
      frame.current = 0;
      const tick = () => {
        let done = 0;
        const output = queue
          .map(({ to, start, end }) => {
            if (frame.current >= end) {
              done += 1;
              return to;
            }
            if (frame.current >= start) return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            return "";
          })
          .join("");
        setText(output);
        if (done < queue.length) {
          frame.current += 1;
          raf = requestAnimationFrame(tick);
        }
      };
      tick();
    };

    const id = window.setInterval(() => {
      index = (index + 1) % phrases.length;
      scrambleTo(phrases[index]);
    }, interval);

    return () => {
      window.clearInterval(id);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interval, phrases]);

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  );
};

export default ScrambleText;
