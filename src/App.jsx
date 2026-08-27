import React, { useEffect, useRef, useState } from "react";

/* Simple inline icons — no external icon library needed, avoids
   version-compatibility issues with lucide-react and React 19. */
const Mail = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>
);
const Github = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);
const Linkedin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4v1.5A5 5 0 0 1 16 8Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
);
const ArrowRight = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
const Menu = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16" /><path d="M4 6h16" /><path d="M4 18h16" /></svg>
);
const X = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);

/* ------------------------------------------------------------------
  EDIT ME FIRST — replace the placeholders below with your real info.
  Everything on the page pulls from this one object.
------------------------------------------------------------------- */
const PROFILE = {
  name: "Vidya Bharti",
  field: "B.Sc. Data Science",
  gradYear: 2027,
  status: "Open to internships",
  email: "vidyabharti2605@gmail.com",
  linkedin: "https://linkedin.com/in/vidya-bharti-224767376/",
  github: "https://github.com/vidyabharti05",
  about:
    "Hi, I'm Vidya — a final-year B.Sc. Data Science student, graduating in 2027. I like taking messy, real-world data and finding the story hiding inside it: cleaning it in Python, querying it in SQL, and shaping it into dashboards and models people can actually use. Right now I'm sharpening my Power BI skills alongside the fundamentals I already use daily — Pandas, Excel, and applied ML basics.",
  skills: [
    { name: "Python", band: "comfortable", width: 90 },
    { name: "SQL", band: "comfortable", width: 85 },
    { name: "Pandas", band: "comfortable", width: 85 },
    { name: "Excel", band: "comfortable", width: 78 },
    { name: "ML Basics", band: "working", width: 58 },
    { name: "Power BI", band: "learning", width: 32 },
  ],
  projects: [
    {
      title: "Ecommerce Sales Customer",
      tags: ["Python", "Pandas", "Matplotlib","Scikit-learn","ML"],
      desc: "Analyzed e-commerce sales, customer behavior, product and delivery patterns, plus a logistic regression model for customer classification — covering ₹15.84M in sales across 96,000+ customers.",
      link: "https://vidyabharti05.github.io/ecommerce-sales-customer-intelligence/",
    },
    {
      title: "Student Performance Predictor",
      tags: ["Python", "scikit-learn", "ML Basics"],
      desc: "A simple model estimating exam outcomes from study habits and attendance — built to learn the end-to-end ML workflow, from cleaning to evaluation.",
      link: "#",
    },
    {
      title: "Sales Performance Dashboard",
      tags: ["Power BI", "Excel"],
      desc: "An interactive dashboard tracking monthly sales, region-wise performance, and top products — built while learning Power BI.",
      link: "#",
    },
  ],
  education: {
    degree: "B.Sc. Data Science",
    years: "2024 – 2027 (Expected)",
    note: "Currently pursuing · final year coursework in statistics, Python, SQL, and machine learning fundamentals",
  },
};

const BAND_META = {
  comfortable: { label: "Comfortable", color: "#58E6C9" },
  working: { label: "Working knowledge", color: "#6FA8FF" },
  learning: { label: "Learning", color: "#F2A65A" },
};

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Cell({ n, label, children, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <section
      ref={ref}
      className={`cell ${visible ? "cell-visible" : ""} ${className}`}
    >
      <div className="cell-io">
        <span className="cell-bracket">In [{n}]:</span>
        <code className="cell-label">{label}</code>
      </div>
      <div className="cell-body">{children}</div>
    </section>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="vb-portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

        .vb-portfolio {
          --ink: #0D1117;
          --panel: #141A21;
          --panel-2: #10151B;
          --border: #232B33;
          --text: #E6EDF3;
          --muted: #8B98A5;
          --teal: #58E6C9;
          --blue: #6FA8FF;
          --amber: #F2A65A;

          background: var(--ink);
          color: var(--text);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }

        .vb-portfolio * { box-sizing: border-box; }

        .vb-portfolio a { color: inherit; text-decoration: none; }

        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Space Grotesk', sans-serif; }

        /* ---------- NAV ---------- */
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 6vw;
          background: rgba(13, 17, 23, 0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          font-family: 'JetBrains Mono', monospace;
          font-size: 15px;
          font-weight: 600;
          color: var(--text);
        }
        .nav-logo span { color: var(--teal); }
        .nav-links {
          display: flex;
          gap: 32px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-links a {
          font-size: 14px;
          color: var(--muted);
          transition: color 0.2s ease;
        }
        .nav-links a:hover, .nav-links a:focus-visible { color: var(--teal); }
        .nav-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text);
          cursor: pointer;
          padding: 4px;
        }
        .mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 12px 6vw 20px;
          background: var(--panel);
          border-bottom: 1px solid var(--border);
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu a {
          padding: 12px 0;
          font-size: 15px;
          color: var(--text);
          border-bottom: 1px solid var(--border);
        }
        .mobile-menu a:last-child { border-bottom: none; }

        @media (max-width: 720px) {
          .nav-links { display: none; }
          .nav-toggle { display: block; }
        }

        /* ---------- SHELL ---------- */
        .shell {
          max-width: 880px;
          margin: 0 auto;
          padding: 0 6vw 120px;
        }

        /* ---------- CELL (notebook block) ---------- */
        .cell {
          margin-top: 64px;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity 0.6s ease, transform 0.6s ease;
          scroll-margin-top: 90px;
        }
        .cell-visible { opacity: 1; transform: translateY(0); }
        .cell-io {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 14px;
        }
        .cell-bracket {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          color: var(--teal);
          white-space: nowrap;
        }
        .cell-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          color: var(--muted);
          overflow-x: auto;
        }
        .cell-body {
          background: var(--panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 28px 30px;
        }

        @media (prefers-reduced-motion: reduce) {
          .cell { transition: none; opacity: 1; transform: none; }
          .cursor-blink { animation: none !important; }
        }

        /* ---------- HERO ---------- */
        .hero {
          padding-top: 72px;
        }
        .hero-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13.5px;
          color: var(--muted);
          background: var(--panel-2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 22px 24px;
          overflow-x: auto;
          white-space: pre;
        }
        .hero-code .kw { color: #C792EA; }
        .hero-code .str { color: var(--teal); }
        .hero-code .num { color: var(--amber); }
        .hero-code .fn { color: var(--blue); }

        .df-table {
          margin-top: 18px;
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
        }
        .df-row {
          display: grid;
          grid-template-columns: 90px 1fr;
          font-size: 14px;
          border-bottom: 1px solid var(--border);
        }
        .df-row:last-child { border-bottom: none; }
        .df-key {
          font-family: 'JetBrains Mono', monospace;
          color: var(--muted);
          padding: 12px 16px;
          background: var(--panel-2);
          border-right: 1px solid var(--border);
        }
        .df-val {
          padding: 12px 16px;
          color: var(--text);
          font-weight: 500;
        }

        .hero-headline {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 700;
          line-height: 1.15;
          margin: 36px 0 16px;
          letter-spacing: -0.01em;
        }
        .hero-headline .accent { color: var(--teal); }
        .hero-sub {
          font-size: 16px;
          color: var(--muted);
          max-width: 520px;
          margin-bottom: 32px;
        }
        .hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; }
        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          font-family: 'Inter', sans-serif;
          transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
          cursor: pointer;
          border: 1px solid transparent;
        }
        .btn:hover { transform: translateY(-1px); }
        .btn-primary { background: var(--teal); color: #0D1117; }
        .btn-primary:hover { background: #6EF0D5; }
        .btn-ghost { border-color: var(--border); color: var(--text); }
        .btn-ghost:hover { border-color: var(--teal); color: var(--teal); }

        .cursor-blink {
          display: inline-block;
          width: 8px;
          height: 16px;
          background: var(--teal);
          margin-left: 4px;
          animation: blink 1s steps(1) infinite;
          vertical-align: middle;
        }
        @keyframes blink { 50% { opacity: 0; } }

        /* ---------- ABOUT ---------- */
        .about-text { font-size: 15.5px; color: var(--text); max-width: 640px; }
        .about-text .comment { color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 13px; display: block; margin-bottom: 16px; }

        /* ---------- SKILLS ---------- */
        .legend { display: flex; gap: 22px; margin-bottom: 26px; flex-wrap: wrap; }
        .legend-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); }
        .dot { width: 9px; height: 9px; border-radius: 50%; }

        .skill-row { margin-bottom: 18px; }
        .skill-row:last-child { margin-bottom: 0; }
        .skill-top { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; }
        .skill-name { font-weight: 500; }
        .skill-band { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: var(--muted); }
        .skill-track {
          height: 8px;
          background: var(--panel-2);
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid var(--border);
        }
        .skill-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 1s ease;
        }

        /* ---------- PROJECTS ---------- */
        .project-grid { display: flex; flex-direction: column; gap: 16px; }
        .project-card {
          border: 1px solid var(--border);
          background: var(--panel-2);
          border-radius: 10px;
          padding: 20px 22px;
          transition: border-color 0.2s ease;
        }
        .project-card:hover { border-color: var(--teal); }
        .project-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
        .project-title { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 600; }
        .project-link { color: var(--muted); flex-shrink: 0; transition: color 0.2s ease; }
        .project-link:hover { color: var(--teal); }
        .project-desc { font-size: 14px; color: var(--muted); margin-bottom: 14px; }
        .tag-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11.5px;
          padding: 4px 9px;
          border-radius: 5px;
          background: rgba(88, 230, 201, 0.08);
          color: var(--teal);
          border: 1px solid rgba(88, 230, 201, 0.25);
        }
        .sample-note { font-size: 11.5px; color: var(--muted); margin-top: 10px; font-style: italic; }

        /* ---------- EDUCATION ---------- */
        .edu-row { display: flex; gap: 18px; }
        .edu-line {
          width: 2px;
          background: linear-gradient(var(--teal), transparent);
          border-radius: 2px;
          flex-shrink: 0;
        }
        .edu-node {
          width: 12px; height: 12px; border-radius: 50%;
          background: var(--teal);
          margin-top: 4px;
          box-shadow: 0 0 0 4px rgba(88, 230, 201, 0.15);
          flex-shrink: 0;
        }
        .edu-degree { font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 600; }
        .edu-years { font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--teal); margin: 4px 0 8px; }
        .edu-note { font-size: 14px; color: var(--muted); }

        /* ---------- CONTACT ---------- */
        .contact-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13.5px;
          color: var(--muted);
          background: var(--panel-2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 20px 22px;
          white-space: pre;
          overflow-x: auto;
        }
        .contact-code .kw { color: #C792EA; }
        .contact-code .str { color: var(--teal); }
        .contact-icons { display: flex; gap: 14px; margin-top: 22px; }
        .icon-btn {
          width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text);
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
        }
        .icon-btn:hover { border-color: var(--teal); color: var(--teal); transform: translateY(-2px); }
        .contact-note { font-size: 13.5px; color: var(--muted); margin-top: 18px; }

        /* ---------- FOOTER ---------- */
        .footer {
          text-align: center;
          padding: 32px 6vw 40px;
          font-size: 12.5px;
          color: var(--muted);
          font-family: 'JetBrains Mono', monospace;
          border-top: 1px solid var(--border);
        }
      `}</style>

      {/* NAV */}
      <nav className="nav">
        <span className="nav-logo">vidya<span>.</span>bharti<span>()</span></span>
        <ul className="nav-links">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <button
          className="nav-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
      </div>

      <div className="shell">
        {/* HERO */}
        <section className="hero" id="top">
          <div className="cell-io">
            <span className="cell-bracket">In [1]:</span>
            <code className="cell-label">build_profile()</code>
          </div>
          <div className="hero-code">
<span className="kw">import</span> pandas <span className="kw">as</span> pd{"\n\n"}
vidya = pd.DataFrame({"{"}{"\n"}
{"    "}<span className="str">"name"</span>:      [<span className="str">"{PROFILE.name}"</span>],{"\n"}
{"    "}<span className="str">"field"</span>:     [<span className="str">"{PROFILE.field}"</span>],{"\n"}
{"    "}<span className="str">"grad_year"</span>: [<span className="num">{PROFILE.gradYear}</span>],{"\n"}
{"    "}<span className="str">"status"</span>:    [<span className="str">"{PROFILE.status}"</span>]{"\n"}
{"}"}){"\n\n"}
vidya
          </div>

          <div className="cell-io" style={{ marginTop: 18 }}>
            <span className="cell-bracket">Out [1]:</span>
          </div>
          <div className="df-table">
            <div className="df-row"><div className="df-key">name</div><div className="df-val">{PROFILE.name}</div></div>
            <div className="df-row"><div className="df-key">field</div><div className="df-val">{PROFILE.field}</div></div>
            <div className="df-row"><div className="df-key">grad_year</div><div className="df-val">{PROFILE.gradYear}</div></div>
            <div className="df-row"><div className="df-key">status</div><div className="df-val">{PROFILE.status}</div></div>
          </div>

          <h1 className="hero-headline">
            Turning raw data into <span className="accent">decisions</span>
            <span className="cursor-blink" />
          </h1>
          <p className="hero-sub">
            A data science student who's comfortable in Python, SQL, Pandas and Excel —
            and currently building fluency in Power BI, one dashboard at a time.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">View projects <ArrowRight size={16} /></a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>
        </section>

        {/* ABOUT */}
        <Cell n={2} label="vidya.about()">
          <span className="about-text">
            <span className="comment"># a short introduction</span>
            {PROFILE.about}
          </span>
        </Cell>

        {/* SKILLS */}
        <Cell n={3} label='skills.sort_values("comfort")' className="skills-cell" >
          <div id="skills" style={{ scrollMarginTop: 90 }} />
          <div className="legend">
            {Object.entries(BAND_META).map(([key, meta]) => (
              <div className="legend-item" key={key}>
                <span className="dot" style={{ background: meta.color }} />
                {meta.label}
              </div>
            ))}
          </div>
          {PROFILE.skills.map((s) => (
            <div className="skill-row" key={s.name}>
              <div className="skill-top">
                <span className="skill-name">{s.name}</span>
                <span className="skill-band">{BAND_META[s.band].label}</span>
              </div>
              <div className="skill-track">
                <div
                  className="skill-fill"
                  style={{ width: `${s.width}%`, background: BAND_META[s.band].color }}
                />
              </div>
            </div>
          ))}
        </Cell>

        {/* PROJECTS */}
        <Cell n={4} label="vidya.projects.head(3)">
          <div id="projects" style={{ scrollMarginTop: 90 }} />
          <div className="project-grid">
            {PROFILE.projects.map((p) => (
              <div className="project-card" key={p.title}>
                <div className="project-head">
                  <span className="project-title">{p.title}</span>
                  <a href={p.link} className="project-link" aria-label={`Open ${p.title}`}>
                    <ArrowRight size={18} />
                  </a>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="tag-row">
                  {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
          <p className="sample-note">
            Sample projects shown above — swap in your own titles, descriptions and GitHub links in the PROFILE object at the top of the file.
          </p>
        </Cell>

        {/* EDUCATION */}
        <Cell n={5} label="vidya.education">
          <div className="edu-row">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className="edu-node" />
              <div className="edu-line" style={{ flex: 1 }} />
            </div>
            <div>
              <div className="edu-degree">{PROFILE.education.degree}</div>
              <div className="edu-years">{PROFILE.education.years}</div>
              <div className="edu-note">{PROFILE.education.note}</div>
            </div>
          </div>
        </Cell>

        {/* CONTACT */}
        <Cell n={6} label="get_in_touch()">
          <div id="contact" style={{ scrollMarginTop: 90 }} />
          <div className="contact-code">
<span className="kw">def</span> get_in_touch():{"\n"}
{"    "}<span className="kw">return</span> {"{"}{"\n"}
{"        "}<span className="str">"email"</span>:    <span className="str">"{PROFILE.email}"</span>,{"\n"}
{"        "}<span className="str">"linkedin"</span>: <span className="str">"{PROFILE.linkedin.replace("https://", "")}"</span>,{"\n"}
{"        "}<span className="str">"github"</span>:   <span className="str">"{PROFILE.github.replace("https://", "")}"</span>{"\n"}
{"    "}{"}"}
          </div>
          <div className="contact-icons">
            <a className="icon-btn" href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={18} /></a>
            <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          </div>
          <p className="contact-note">Open to Data Analyst / Data Science internship opportunities — feel free to reach out.</p>
        </Cell>
      </div>

      <footer className="footer">© {new Date().getFullYear()} {PROFILE.name} · built with React</footer>
    </div>
  );
}