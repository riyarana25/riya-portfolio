"use client";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ACHIEVEMENTS, CONFIG, INFO, JOBS, LINKS, PROJECTS, SKILLS, type Job } from "@/lib/data";
import Icon from "./Icon";
import Tilt from "./Tilt";
import ProjectArt from "./ProjectArt";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

const SECTIONS = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["achievements", "Achievements"], ["contact", "Contact"]] as const;

function Logo() {
  return (<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 29L16 4l13 25h-7.5L16 17.5 10.5 29z" fill="#ff6a1f" /><path d="M16 4l13 25h-6L16 15z" fill="#e2521a" /></svg>);
}

function Nav() {
  const [on, setOn] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top"><Logo /><span>Riya <b>Rana</b></span></a>
        <nav aria-label="Sections"><ul>{SECTIONS.map(([id, l]) => <li key={id}><a href={"#" + id} className={on === id ? "on" : ""}>{l}</a></li>)}</ul></nav>
        <a className="btn talk" href={"mailto:" + LINKS.email}>Email me</a>
      </div>
    </header>
  );
}

const ROLES = ["Software Engineer", "Backend Developer", "Systems Builder"];

function Hero({ status }: { status: string }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2800); return () => clearInterval(t); }, []);
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="hello">Hello, I'm</p>
          <h1>Riya<br />Rana</h1>
          <span className="role"><AnimatePresence mode="wait"><motion.span key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }} style={{ display: "inline-block" }}>{ROLES[i]}</motion.span></AnimatePresence><i /></span>
          <p className="lede">I build <b>backend and scalable systems</b>, and I like owning a problem from the first design to the live system.</p>
          <div className="ctas">
            <a className="btn primary" href="#projects">View my work <Icon name="arrow" /></a>
            <a className="btn hero-mail" href={"mailto:" + LINKS.email}>Email me</a>
            {CONFIG.resumeUrl && <a className="btn" href={CONFIG.resumeUrl}>Download resume</a>}
          </div>
          <div className="find">
            <span>Find me on</span>
            <div className="socials">
              <a className="soc" href={LINKS.linkedin} aria-label="LinkedIn">in</a>
              <a className="soc" href={LINKS.github} aria-label="GitHub">GH</a>
              <a className="soc" href={LINKS.codeforces} aria-label="Codeforces">CF</a>
            </div>
          </div>
          <div style={{ marginTop: 26 }}><span className="chip"><span className="dot" />{status}</span></div>
        </div>
        <div className="hero-visual">
          {CONFIG.photoUrl && <img src={CONFIG.photoUrl} alt="Riya Rana" />}
          <div className="badge-box"><b>2×</b><span>Amazon<br />SDE Intern</span></div>
        </div>
      </div>
      <div className="scroll-cue">scroll</div>
    </section>
  );
}

function About() {
  return (
    <section className="sec" id="about" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal>
          <div className="card about">
            <div>
              <p className="eyebrow">About me</p>
              <h2>I'm an engineer who loves building <span className="grad">scalable systems.</span></h2>
              <p className="body">I'm a final-year Computer Science student at NIT Jamshedpur. I like looking after a project from the first design to the live system, including the monitoring that tells you it works. Outside work I solve problems on Codeforces and build things from scratch.</p>
              <div className="sig">Riya Rana</div>
            </div>
            <div className="info">{INFO.map((x) => <div key={x.k}><span className="ico"><Icon name={x.i} /></span><div><small>{x.k}</small><b>{x.v}</b></div></div>)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function JobCard({ job, onActive }: { job: Job; onActive: () => void }) {
  return (
    <motion.article className={"glass job" + (job.live ? " live" : "")} onViewportEnter={onActive} viewport={{ amount: 0.55 }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} id={"job-" + job.id}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div><h3>{job.role}</h3><p className="org">{job.org} · {job.place}</p></div>
        <div style={{ textAlign: "right", display: "grid", gap: 8, justifyItems: "end" }}><span className="when">{job.when}</span></div>
      </div>
      <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      {job.cert === "2026" && <a className="pill" href={CONFIG.cert2026Url}>View internship certificate</a>}
      {job.cert === "2025" && CONFIG.cert2025Url && <a className="pill" href={CONFIG.cert2025Url}>View internship certificate</a>}
    </motion.article>
  );
}

function Experience() {
  const [a, setA] = useState(0);
  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <Reveal><p className="eyebrow">Experience</p><h2>Where I have <span className="grad">worked</span></h2></Reveal>
        <div className="exp-grid">
          <div className="exp-side">
            <AnimatePresence mode="wait">
              <motion.div key={a} initial={{ opacity: 0, y: 30, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -30, rotateX: 40 }} transition={{ duration: 0.4 }} style={{ transformPerspective: 800 }}>
                <div className="exp-big grad">{JOBS[a].label}</div>
              </motion.div>
            </AnimatePresence>
            <div className="exp-dots" aria-hidden>{JOBS.map((j, i) => <i key={j.id} className={i === a ? "on" : ""} />)}</div>
          </div>
          <div className="jobs">{JOBS.map((j, i) => <JobCard key={j.id} job={j} onActive={() => setA(i)} />)}</div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const rail = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const update = () => {
    const el = rail.current; if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    setProg(el.scrollLeft / max);
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  };
  useEffect(() => { update(); addEventListener("resize", update); return () => removeEventListener("resize", update); }, []);
  const go = (dir: number) => {
    const el = rail.current; if (!el) return;
    el.scrollBy({ left: dir * Math.min(540, el.clientWidth * 0.8), behavior: "smooth" });
  };
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !rail.current) return;
    drag.current = { down: true, x: e.clientX, left: rail.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d.down || !rail.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) { d.moved = true; rail.current.classList.add("dragging"); }
    if (d.moved) rail.current.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    drag.current.down = false; rail.current?.classList.remove("dragging");
    setTimeout(() => { drag.current.moved = false; }, 0);
  };
  return (
    <section id="projects" className="sec reel">
      <div className="wrap">
        <Reveal>
          <div className="reel-top">
            <div><p className="eyebrow">Selected work</p><h2>Things I <span className="grad">built</span></h2></div>
            <div className="reel-ctl">
              <span className="reel-hint">Swipe or drag sideways</span>
              <button className="arrow" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous project">←</button>
              <button className="arrow" onClick={() => go(1)} disabled={edge.end} aria-label="Next project">→</button>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="reel-rail" ref={rail} onScroll={update} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); } }}>
        <div className="reel-track">
          {PROJECTS.map((p) => (
            <Tilt key={p.n} className="glass pcard" max={4}>
              <div className="art"><ProjectArt kind={p.art} /></div>
              <div className="pbody">
                <span className="pnum">{p.n} · {p.kicker}</span>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <ul>{p.points.map((q) => <li key={q}>{q}</li>)}</ul>
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                {p.href && <a className="pill" href={p.href}>View on GitHub</a>}
              </div>
            </Tilt>
          ))}
        </div>
      </div>
      <div className="wrap"><div className="reel-bar" aria-hidden><i style={{ transform: `scaleX(${Math.max(0.08, prog)})` }} /></div></div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <Reveal><p className="eyebrow">Skills</p><h2>What I <span className="grad">work with</span></h2></Reveal>
        <div className="skills-grid">
          {Object.entries(SKILLS).map(([g, items], i) => (
            <Reveal key={g} delay={i * 0.05}><div className="card sk"><h3>{g}</h3><div className="tags">{items.map((t) => <span className="tag" key={t}>{t}</span>)}</div></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="sec" id="achievements">
      <div className="wrap">
        <Reveal><p className="eyebrow">Achievements</p><h2>Results I can <span className="grad">point to</span></h2></Reveal>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.t} delay={i * 0.05}>
              <Tilt className="glass ach" as={a.href ? "a" : "div"} href={a.href} max={12}>
                <span className="big grad">{a.big}</span><b>{a.t}</b><p>{a.d}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const href = "mailto:" + LINKS.email + "?subject=" + encodeURIComponent("Hello from " + (f.name || "your portfolio")) + "&body=" + encodeURIComponent(f.msg + (f.email ? "\n\nReply to: " + f.email : ""));
  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <Reveal><p className="eyebrow">Let's work together</p><h2>Get in <span className="grad">touch</span></h2></Reveal>
        <Reveal>
          <div className="card contact">
            <div>
              <h3>Hiring for SDE-1?</h3>
              <p className="lead">I'm looking for backend and scalable-systems roles. Send a note and I'll reply.</p>
              <div className="clist">
                <a href={"mailto:" + LINKS.email}><span className="ico"><Icon name="mail" /></span>{LINKS.email}</a>
                <a href={LINKS.linkedin}><span className="ico">in</span>LinkedIn</a>
                <a href={LINKS.github}><span className="ico">GH</span>GitHub</a>
                <a href={LINKS.codeforces}><span className="ico">CF</span>Codeforces</a>
              </div>
            </div>
            <form className="form" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Your name" aria-label="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
              <input type="email" placeholder="Your email" aria-label="Your email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
              <textarea placeholder="Your message" aria-label="Your message" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
              <a className="btn primary" href={href} style={{ justifySelf: "start" }}>Send message <Icon name="arrow" /></a>
              <span className="note">This opens your email app with the message filled in.</span>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [webgl, setWebgl] = useState(false);
  const status = "Currently interning at P&G";
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  useEffect(() => {
    setWebgl(hasWebGL());
  }, []);
  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <div className="slab" aria-hidden="true" />
      {webgl && <Scene />}
      <Nav />
      <main>
        <Hero status={status} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer><div className="wrap"><span>© Riya Rana</span><span>Built with Next.js and three.js</span></div></footer>
    </>
  );
}
