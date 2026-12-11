import { useState, useEffect, useRef, Fragment } from "react";
import "./WeddingInvitation.css";
import ArchInvitation, { Ornament, Sparkles } from "./ArchInvitation";
import dividerImage from "./assets/line-divider2.webp"; // small flower divider under headings
import flowerImage from "./assets/flower-decor.webp"; // flower that travels down the timeline
import venueImage from "./assets/venue.webp"; // palace picture in the Location section
import chandelierImage from "./assets/chandelier.webp";
import heroGif from "./assets/wedding-hero.gif";
import envelopeImage from "./assets/envelope.webp";


/* ====== EDIT THIS DATA (or pass your own via the `data` prop) ====== */
export const defaultData = {
  bride: "Amira",
  groom: "Yusuf",
  eventDate: "2027-05-20T16:00:00",
  dateLines: ["20 May 2027"],
  bismillah: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  arabicBlocks: [
    ["الآنسة أميرة والسيد يوسف"],
    [
      "يسعدهما ويشرفهما أن يدعوا",
      "حضرتكم الكريمة",
      "لمشاركتهما فرحة حفل زفافهما",
    ],
    [
      "وذلك بمشيئة الله تعالى يوم",
      "السبت 20 May 2027",
      "على الساعة الرابعة مساء",
    ],
  ],
  venue: {
    name: "Beldi Country Club",
    city: "Marrakech, Morocco",
    mapQuery: "Beldi Country Club Marrakech",
  },
  timeline: [
    { time: "16:00", label: "Welcome Reception" },
    { time: "17:00", label: "Nikah Ceremony" },
    { time: "19:00", label: "Dinner" },
    { time: "20:00", label: "Party" },
  ],
  dressCode: {
    text: "We kindly invite you to dress in elegant attire that reflects the style and spirit of our special day.",
    colors: ["#556b3a", "#4a1a2b", "#3a2f32", "#efe6dc"],
    ladies: "Formal dresses in elegant, polished styles are encouraged.",
    gentlemen: "Well-tailored suits with classic dress shoes are preferred.",
  },
  text: {
    countdown: "The Celebration Begins",
    timeline: "Timeline of the event",
    venue: "Location",
    dress: "Dress Code",
    palette: "Color palette",
    rsvp: "Confirmez Votre Présence",
    map: "Itinéraire Google Maps",
    closing: "Au plaisir de vous accueillir",
  },
  whatsapp: "919999999999", // country code + number, no + or spaces
  // Hero is imported from src/assets. The other images are optional files in public/images/
  // (a missing one is simply hidden). The arch card images live in ArchInvitation.jsx.
  images: {
    hero: heroGif,
    venue: venueImage,
    dress: "/images/dress.png",
    chandelier: chandelierImage,
  },
  video: "/videos/bg.mp4", // optional cover video in public/videos/
  music: "/music.mp3", // optional song in public/
};

/* ====== HELPERS ====== */
function useCountdown(target) {
  const calc = () => {
    const diff = Math.max(new Date(target).getTime() - Date.now(), 0);
    return [
      Math.floor(diff / 864e5),
      Math.floor((diff % 864e5) / 36e5),
      Math.floor((diff % 36e5) / 6e4),
      Math.floor((diff % 6e4) / 1e3),
    ];
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const Img = ({ src, className }) => (
  <img
    src={src}
    className={className}
    alt=""
    loading="lazy"
    onError={(e) => (e.currentTarget.style.display = "none")}
  />
);

const Heading = ({ children }) => (
  <>
    <h2 className="h">{children}</h2>
    <img src={dividerImage} className="hdiv" alt="" aria-hidden="true" />
  </>
);

/* ====== SECTIONS ====== */
// function Cover({ data, hidden, onOpen }) {
//   return (
//     <div className={`wi-cover ${hidden ? "hide" : ""}`} onClick={onOpen}>
//       {data.video && (
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           src={data.video}
//           onError={(e) => e.currentTarget.remove()}
//         />
//       )}
//       <div className="names">
//         {data.bride} &amp; {data.groom}
//       </div>
//       <small>Tap to open</small>
//     </div>
//   );
// }


// Wavy-edged wax shape, generated once


function Cover({ hidden, onOpen, onTap }) {
  const [phase, setPhase] = useState("idle");

  const handleOpen = () => {
    if (phase !== "idle" || hidden) return;
    onTap?.(); // start the music right at the tap
    setPhase("split");
    setTimeout(onOpen, 1500);
  };

  return (
    <div
      className={`wi-cover is-${phase} ${hidden ? "hide" : ""}`}
      style={{ "--env": `url(${envelopeImage})` }}
    >
      <div className="wi-stage">
        <div className="env-half l">
          <i />
        </div>
        <div className="env-half r">
          <i />
        </div>

        {/* invisible tap target placed over the seal in the image */}
        <button
          type="button"
          className="seal-tap"
          onClick={handleOpen}
          aria-label="Open wedding invitation"
        />

        <p className="env-hint">Touch the seal to open</p>
      </div>
    </div>
  );
}


function GifHero() {
  return (
    <section className="gif-hero">
      <img
        src={heroGif}
        alt="Farhana and Sufail wedding invitation"
        className="hero-gif"
      />
    </section>
  );
}

function Countdown({ target, title }) {
  const t = useCountdown(target);
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <div className="count">
        {t.map((v, i) => (
          <Fragment key={labels[i]}>
            <div className="cell">
              <b>{i === 0 ? v : String(v).padStart(2, "0")}</b>
              <span>{labels[i]}</span>
            </div>
            {i < 3 && <i>:</i>}
          </Fragment>
        ))}
      </div>
    </Reveal>
  );
}

function Timeline({ items, title, flower }) {
  const box = useRef(null);
  const fl = useRef(null);

  // Move the flower down the line while the page scrolls
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = box.current;
      const f = fl.current;
      if (!el || !f) return;
      const r = el.getBoundingClientRect();
      const half = (el.querySelector(".tl")?.offsetHeight || 0) / 2; // flower travels centre of first row -> centre of last row
      // 0 when the timeline's top reaches 60% of the screen, 1 when its bottom does
      const p = Math.min(
        Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0),
        1,
      );
      const y = half + p * (r.height - half * 2);
      f.style.transform = `translate3d(-50%, ${y - f.offsetHeight / 2}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <div className="tls" ref={box}>
        {items.map((it) => (
          <div className="tl" key={it.time}>
            <time>{it.time}</time>
            <div className="mk">
              <span className="diamond" />
            </div>
            <em>{it.label}</em>
          </div>
        ))}
        <img
          ref={fl}
          src={flower}
          className="tl-flower"
          alt=""
          aria-hidden="true"
        />
      </div>
    </Reveal>
  );
}

function Venue({ venue, title, image }) {
  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <svg className="pin" viewBox="0 0 24 30" aria-hidden="true">
        <defs>
          <linearGradient id="pinGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9a45c" />
            <stop offset="1" stopColor="#8a6a3d" />
          </linearGradient>
        </defs>
        <path
          d="M12 1C6.9 1 2.8 5.1 2.8 10.2 2.8 17 12 29 12 29S21.2 17 21.2 10.2C21.2 5.1 17.1 1 12 1Z"
          fill="url(#pinGold)"
        />
        <circle cx="12" cy="10.2" r="5.4" fill="#fbefe0" />
        <path
          d="M12 13.2S7.8 10.3 7.8 7.7C7.8 6.4 8.8 5.6 9.9 5.6 10.9 5.6 11.6 6.2 12 6.9 12.4 6.2 13.1 5.6 14.1 5.6 15.2 5.6 16.2 6.4 16.2 7.7 16.2 10.3 12 13.2 12 13.2Z"
          fill="#a8854a"
          transform="translate(12 10.2) scale(.72) translate(-12 -9.4)"
        />
      </svg>
      <p className="vname">{venue.name}</p>
      <p className="vcity">{venue.city}</p>
      <Img src={image} className="venue-img" />
    </Reveal>
  );
}

function DressCode({ dress, text, image }) {
  return (
    <Reveal className="sec">
      <Heading>{text.dress}</Heading>
      <Img src={image} className="dress-img" />
      <p className="dtxt">{dress.text}</p>
      <h3 className="sub">{text.palette}</h3>
      <div className="palette">
        {dress.colors.map((c) => (
          <i key={c} style={{ background: c }} />
        ))}
      </div>
      <h3 className="sub">Ladies</h3>
      <p className="dtxt">{dress.ladies}</p>
      <h3 className="sub">Gentlemen</h3>
      <p className="dtxt">{dress.gentlemen}</p>
    </Reveal>
  );
}

function Rsvp({ whatsapp, title }) {
  const [f, setF] = useState({ name: "", guests: "", attend: "yes" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const msg = `Bonjour ! Je suis ${f.name}, ${f.attend === "yes" ? "je serai présent(e)" : "je ne pourrai pas être présent(e)"}. Nombre de personnes : ${f.guests || 1}.`;
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };
  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <form onSubmit={submit}>
        <label>
          Nom
          <input type="text" required value={f.name} onChange={set("name")} />
        </label>
        <label>
          Nombre de personnes
          <input
            type="number"
            min="1"
            max="10"
            value={f.guests}
            onChange={set("guests")}
          />
        </label>
        <label>Serez-vous présent?</label>
        <label className="radio">
          <input
            type="radio"
            name="a"
            value="yes"
            checked={f.attend === "yes"}
            onChange={set("attend")}
          />
          Oui, je serai présent(e)
        </label>
        <label className="radio">
          <input
            type="radio"
            name="a"
            value="no"
            checked={f.attend === "no"}
            onChange={set("attend")}
          />
          Désolé(e), je ne pourrai pas être présent(e)
        </label>
        <button className="btn" type="submit">
          Soumettre
        </button>
      </form>
    </Reveal>
  );
}

function MapSection({ venue, title }) {
  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <iframe
        className="map"
        loading="lazy"
        allowFullScreen
        title="Map"
        src={`https://www.google.com/maps?q=${encodeURIComponent(venue.mapQuery)}&output=embed`}
      />
    </Reveal>
  );
}


function ScratchCard({ value, label, script, onDone }) {
  const cv = useRef(null);
  const st = useRef({
    down: false,
    x: 0,
    y: 0,
    sx: 0,
    sy: 0,
    t: 0,
    n: 0,
    done: false,
  });
  const [done, setDone] = useState(false);

  // paint the gold foil
  useEffect(() => {
    const c = cv.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = c.clientWidth * dpr;
    c.height = c.clientHeight * dpr;
    const ctx = c.getContext("2d");
    const { width: w, height: h } = c;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#ead7a8");
    g.addColorStop(0.35, "#c9a45c");
    g.addColorStop(0.65, "#ecd9ad");
    g.addColorStop(1, "#b08d57");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255,255,255,.22)";
    ctx.lineWidth = dpr;
    for (let i = -h; i < w; i += 7 * dpr) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.font = `${w * 0.3}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦", w / 2, h / 2);
  }, []);

  const finish = () => {
    if (st.current.done) return;
    st.current.done = true;
    setDone(true);
    onDone?.();
  };

  const pos = (e) => {
    const c = cv.current;
    const r = c.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * c.width) / r.width,
      ((e.clientY - r.top) * c.height) / r.height,
    ];
  };

  const line = (x1, y1, x2, y2) => {
    const c = cv.current;
    const ctx = c.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineWidth = c.width * 0.22;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  const cleared = () => {
    const c = cv.current;
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    let t = 0;
    for (let i = 3; i < d.length; i += 64) {
      t++;
      if (d[i] < 40) n++;
    }
    return n / t;
  };

  const down = (e) => {
    const s = st.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    const [x, y] = pos(e);
    Object.assign(s, {
      down: true,
      x,
      y,
      sx: e.clientX,
      sy: e.clientY,
      t: Date.now(),
      n: 0,
    });
    line(x, y, x + 0.1, y);
  };
  const move = (e) => {
    const s = st.current;
    if (!s.down) return;
    const [x, y] = pos(e);
    line(s.x, s.y, x, y);
    s.x = x;
    s.y = y;
    if (++s.n % 10 === 0 && cleared() > 0.5) finish();
  };
  const up = (e) => {
    const s = st.current;
    if (!s.down) return;
    s.down = false;
    const tap =
      Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 8 &&
      Date.now() - s.t < 350;
    if (tap || cleared() > 0.5) finish();
  };

  return (
    <div className="scr-item">
      <div className={`scr-card ${done ? "done" : ""}`}>
        <span className={`scr-val ${script ? "script" : ""}`}>{value}</span>
        <canvas
          ref={cv}
          className="scr-cv"
          role="button"
          tabIndex={0}
          aria-label={`Reveal ${label}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={() => (st.current.down = false)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && finish()}
        />
      </div>
      <span className="scr-lbl">{label}</span>
    </div>
  );
}

function ScratchDate({ data, title, hint }) {
  const [count, setCount] = useState(0);
  const d = new Date(data.eventDate);
  const month = new Intl.DateTimeFormat("fr-FR", { month: "long" }).format(d);
  const items = [
    { label: "Day", value: d.getDate() },
    {
      label: "Month",
      value: month.charAt(0).toUpperCase() + month.slice(1),
      script: true,
    },
    { label: "Year", value: d.getFullYear() },
  ];
  return (
    <Reveal className="sec">
      <Heading>{title}</Heading>
      <p className="scr-hint">✦ {hint} ✦</p>
      <div className="scr">
        {items.map((it) => (
          <ScratchCard
            key={it.label}
            {...it}
            onDone={() => setCount((n) => n + 1)}
          />
        ))}
      </div>
      <p className={`scr-note ${count === 3 ? "show" : ""}`}>
        {data.dateLines[1]}
      </p>
    </Reveal>
  );
}


/* ====== MAIN ====== */
export default function WeddingInvitation({ data = defaultData }) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const T = data.text;

  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  const startMusic = async () => {
    const a = audio.current;
    if (!a) return;

    try {
      await a.play();
      setPlaying(true);
    } catch (error) {
      console.error("Music playback failed:", error);
      setPlaying(false);
    }
  };

  const open = () => setOpened(true);
  const toggle = async () => {
    const a = audio.current;
    if (!a) return;

    try {
      if (a.paused) {
        await a.play();
      } else {
        a.pause();
      }
    } catch (error) {
      console.error("Music playback failed:", error);
    }
  };

  return (
    <div className="wi">
      <Cover hidden={opened} onOpen={open} onTap={startMusic} />
      {data.music && (
        <audio
          ref={audio}
          loop
          preload="auto"
          src={data.music}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => {
            console.error("Unable to load wedding music");
            setPlaying(false);
          }}
        />
      )}
      {opened && data.music && (
        <button
          className="wi-music"
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          aria-pressed={playing}
          title={playing ? "Pause music" : "Play music"}
          style={{ opacity: playing ? 1 : 0.4 }}
        >
          {playing ? "♫" : "♪"}
        </button>
      )}

      <div className="wi-col">
        <Sparkles count={90} />

        {/* Animated wedding invitation GIF */}
        <GifHero />

        {/* Arch invitation comes immediately after the GIF */}
        <ArchInvitation data={data} />
        <ScratchDate
          data={data}
          title={T.date || "The Date"}
          hint={T.scratch || "Scratch to reveal the date"}
        />
        <Countdown target={data.eventDate} title={T.countdown} />
        <Timeline
          items={data.timeline}
          title={T.timeline}
          flower={flowerImage}
        />
        <Venue venue={data.venue} title={T.venue} image={data.images.venue} />
        <DressCode dress={data.dressCode} text={T} image={data.images.dress} />
        <Rsvp whatsapp={data.whatsapp} title={T.rsvp} />
        <MapSection venue={data.venue} title={T.map} />
        <Reveal className="sec closing">
          {/* Golden chandelier */}
          <Img src={data.images.chandelier} className="chand" />

          {/* Closing message */}
          <h2 className="closing-text">We look forward to welcoming you</h2>

          {/* Horizontal decorative line */}
          <img src={dividerImage} className="closing-divider" alt="" />

          {/* Small flower decoration */}
          <img src={flowerImage} className="closing-flower" alt="" />
        </Reveal>
      </div>
    </div>
  );
}
