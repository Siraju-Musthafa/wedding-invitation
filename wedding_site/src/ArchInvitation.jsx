import { useEffect, useMemo, useRef, useState } from "react";
import "./ArchInvitation.css";

// Images are imported from src/assets, so Vite bundles them and the paths always work
import frameImage from "./assets/frame.webp";
import bismillahImage from "./assets/bismillah.webp";
import ornamentImage from "./assets/ornament.webp";

const IMG = {
  frame: frameImage,
  bismillah: bismillahImage,
  ornament: ornamentImage,
};

/* Gold line + flower ornament.
   lines = true  -> full ornament (flower with lines on both sides)
   lines = false -> only the centre flower (cropped) */
export function Ornament({ lines = false, src = IMG.ornament }) {
  const img = <img src={src} className="ai-orn" alt="" aria-hidden="true" />;
  return lines ? img : <span className="ai-orn-crop">{img}</span>;
}

/* Floating gold glitter */
export function Sparkles({ count = 28 }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        delay: Math.random() * 6,
        dur: 3 + Math.random() * 4,
      })),
    [count],
  );

  return (
    <div className="ai-sparkles" aria-hidden="true">
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function ArchInvitation({ data }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="ai-section">
      <div
        ref={ref}
        className={`ai-card ${shown ? "in" : ""}`}
        style={{ backgroundImage: `url("${IMG.frame}")` }}
      >
        <div className="ai-content">
          <img
            className="ai-bismillah"
            src={IMG.bismillah}
            alt={data.bismillah}
          />
          <Ornament />

          {data.arabicBlocks.map((block, i) => (
            <p key={i} className="ai-ar">
              {block.map((line, j) => (
                <span key={j}>{line}</span>
              ))}
            </p>
          ))}

          <p className="ai-ar">بقاعة</p>
          <p className="ai-venue">{data.venue.name}</p>
          <Ornament lines />
        </div>
      </div>
    </section>
  );
}
