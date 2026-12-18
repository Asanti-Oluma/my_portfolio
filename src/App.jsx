import { useEffect, useRef, useState } from "react";
import { projects } from "./projects.js";


const me = {
  name: "Asanti Oluma",
  initials: "AO",
  roles: ["Full-Stack Developer", "Backend Developer"],
  intro: "software engineering student building complete apps: React interfaces, Node/Express APIs, with the databases behind them and in AI stream.",
  about: "Software Engineering student at Addis Ababa University with hands-on experience building full-stack, mobile, and web applications using JavaScript, React, Node.js, Flutter, Python, and Java. I have a strong foundation in software development principles, algorithms, and data structures. I am passionate about creating efficient and scalable solutions to real-world problems and  a quick learner and always eager to explore new technologies and frameworks.",
  email: "olumaasanti143@gmail.com",
  github: "https://github.com/Asanti-Oluma",
  linkedin: "https://linkedin.com/in/asanti-oluma",
  cv: "/public/CV.pdf", 
  stats: [
    { n: 4, suffix: "+", label: "Projects built" },
    { n: 2, suffix: "", label: "Team projects" },
    { n: 3, suffix: "", label: "Languages" },
  ],
  tech: ["React", "Node.js", "Express", "PostgreSQL", "Flutter", "Python", "Git"],
  education: [
    { title: "BSc in Software Engineering", place: "Addis Ababa University", years: "2023 – Present" },
  ],
  certs: [
    { title: "BRUH-ENAT HACKATHON", issuer: "Bruh-enat", year: "2026" , link:"https://drive.google.com/file/d/1imgRkmkeNK4NNc6_17-zC4r0GwU6ONjd/view?usp=drive_link"},
  ],
  skills: [
    { name: "React", level: 85 },
    { name: "Node.js / Express", level: 80 },
    { name: "PostgreSQL", level: 70 },
    { name: "Python", level: 75 },
  ],
};

function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(words[0]); return; }
    const word = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}

function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.3 });
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

function Stat({ n, suffix, label }) {
  const [ref, seen] = useInView();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let c = 0;
    const id = setInterval(() => { c += 1; setV(c); if (c >= n) clearInterval(id); }, 300 / n + 40);
    return () => clearInterval(id);
  }, [seen, n]);
  return <div ref={ref} className="stat"><b>{v}{suffix}</b><span>{label}</span></div>;
}

function Skill({ name, level }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className="skill">
      <div><span>{name}</span><span>{level}%</span></div>
      <div className="bar" role="progressbar" aria-valuenow={level} aria-valuemin="0" aria-valuemax="100" aria-label={name}>
        <i style={{ width: seen ? `${level}%` : 0 }} />
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [state, setState] = useState({ phase: "idle", error: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) { setState({ phase: "error", error: "Contact form isn't set up yet. Please email me directly." }); return; }
    if (form.website) { setState({ phase: "sent", error: "" }); return; } 
    setState({ phase: "sending", error: "" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: `Portfolio message from ${form.name}`, name: form.name, email: form.email, message: form.message }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Something went wrong.");
      setState({ phase: "sent", error: "" });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) { setState({ phase: "error", error: "Couldn't send the message. Try again or email me directly." }); }
  }
  return (
    <form onSubmit={submit} className="contact card">
      <label>Name<input value={form.name} onChange={set("name")} required /></label>
      <label>Email<input type="email" value={form.email} onChange={set("email")} required /></label>
      <label>Message<textarea rows="5" value={form.message} onChange={set("message")} required /></label>
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} />
      <button className="btn" disabled={state.phase === "sending"}>{state.phase === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status" className={state.phase}>
        {state.phase === "sent" && "Message sent. I'll reply soon."}
        {state.phase === "error" && state.error}
      </p>
    </form>
  );
}

export default function App() {
  const [photoOk, setPhotoOk] = useState(true);
  const role = useTyping(me.roles);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <b>{me.initials}</b>
        <a href="#about">About</a><a href="#education">Education</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
      </nav>

      <header className="hero">
        <div className="hero-text">
          <p className="hi">Hi, I'm {me.name}</p>
          <h1>I'm a <span className="typed">{role}</span><span className="caret" aria-hidden="true" /></h1>
          <p className="intro">{me.intro}</p>
          <p className="actions">
            <a className="btn" href={me.cv} download>Download CV</a>
            <a className="ghost" href={me.github}>GitHub</a>
            <a className="ghost" href={me.linkedin}>LinkedIn</a>
          </p>
        </div>
        <div className="avatar">
          {photoOk ? <img src="/me.jpg" alt={me.name} onError={() => setPhotoOk(false)} /> : <span>{me.initials}</span>}
        </div>
      </header>

      <div className="tech" aria-label="Tech stack">{me.tech.map((t) => <span key={t}>{t}</span>)}</div>

      <main>
        <section id="about" className="split">
          <div>
            <h2>About me</h2>
            <p>{me.about}</p>
          </div>
          <div className="stats">{me.stats.map((s) => <Stat key={s.label} {...s} />)}</div>
        </section>

        <section id="education" className="two">
          <div>
            <h2>Education</h2>
            {me.education.map((e) => (
              <div className="card item" key={e.title}><h3>{e.title}</h3><p>{e.place}</p><small>{e.years}</small></div>
            ))}
          </div>
          <div>
            <h2>Certificates</h2>
            {me.certs.map((c) => (
              <div className="card item" key={c.title}><h3>{c.title}</h3><p>{c.issuer}</p><small>{c.year}</small>{c.link && <p><a href={c.link} target="_blank" rel="noopener noreferrer">View Certificate</a></p>}</div>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li className="card" key={p.id}>
                <div className="shot">{p.image ? <img src={p.image} alt={`${p.title} screenshot`} /> : <span>{p.title}</span>}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.impact && <p className="impact">{p.impact}</p>}
                {p.stack.length > 0 && <p className="chips">{p.stack.map((s) => <em key={s}>{s}</em>)}</p>}
                <p className="actions">
                  {p.repo && <a className="ghost" href={p.repo}>Code</a>}
                  {p.live && <a className="ghost" href={p.live}>Live demo</a>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="split">
          <h2>My skills</h2>
          <div>{me.skills.map((s) => <Skill key={s.name} {...s} />)}</div>
        </section>

        <section id="contact" className="split">
          <div>
            <h2>Contact me</h2>
            <a href={`mailto:${me.email}`}>{me.email}</a>
          </div>
          <Contact />
        </section>
      </main>
      <footer>© {new Date().getFullYear()} {me.name}</footer>
    </>
  );
}
