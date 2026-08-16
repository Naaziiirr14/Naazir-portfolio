import { useEffect, useState } from "react";
import { profile, skills, featured, projects } from "./data";
import photo from "./assets/naazir.png";

const TABS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const DOT = {
  database: "bg-teal",
  backend: "bg-amber",
  frontend: "bg-rose",
  language: "bg-teal",
  tools: "bg-amber",
  deploy: "bg-rose",
};

function useTypewriter(text, speed = 45, startDelay = 300) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    let timeout;
    const start = setTimeout(() => {
      const tick = () => {
        i++;
        setOut(text.slice(0, i));
        if (i < text.length) timeout = setTimeout(tick, speed);
      };
      tick();
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timeout);
    };
  }, [text, speed, startDelay]);
  return out;
}

function TabBar({ active, onSelect }) {
  return (
    <nav className="sticky top-0 z-40 bg-surface/95 backdrop-blur border-b border-border">
      <div className="max-w-5xl mx-auto flex items-center px-3 sm:px-6">
        <div className="flex gap-1 pr-2 mr-2 border-r border-border shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-teal/70" />
        </div>
        <div className="flex overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => onSelect(t.id)}
              className={`font-mono text-sm px-4 py-3 border-r border-border whitespace-nowrap transition-colors ${
                active === t.id
                  ? "bg-bg text-amber border-t-2 border-t-amber"
                  : "text-muted hover:text-ink border-t-2 border-t-transparent"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const typed = useTypewriter("whoami", 90, 400);
  const done = typed === "whoami";
  return (
    <header className="max-w-5xl mx-auto px-6 pt-16 pb-20">
      <div className="rounded-lg border border-border bg-surface overflow-hidden shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-surface2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber" />
          <span className="w-2.5 h-2.5 rounded-full bg-teal" />
          <span className="ml-3 font-mono text-xs text-muted">
            naazir@portfolio: ~
          </span>
        </div>
        <div className="p-6 sm:p-10 font-mono text-sm sm:text-base grid sm:grid-cols-[1fr_auto] gap-8 sm:gap-10 items-start">
          <div>
            <p className="text-muted">
              <span className="text-teal">$</span> {typed}
              {!done && <span className="cursor-blink">▍</span>}
            </p>
            {done && (
              <div className="fade-up mt-4">
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tight">
                  {profile.name}
                </h1>
                <p className="mt-2 text-amber text-lg sm:text-xl">
                  {profile.title}
                </p>
                <p className="mt-4 max-w-xl text-muted font-body text-sm sm:text-base leading-relaxed">
                  {profile.tagline}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-md border border-border bg-surface2 hover:border-amber hover:text-amber transition-colors text-sm"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-md border border-border bg-surface2 hover:border-teal hover:text-teal transition-colors text-sm"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="px-4 py-2 rounded-md bg-amber text-bg font-medium hover:bg-amber/90 transition-colors text-sm"
                  >
                    Email me
                  </a>
                </div>
              </div>
            )}
          </div>
          {done && (
            <div className="fade-up justify-self-center sm:justify-self-end shrink-0">
              <div className="relative w-40 sm:w-52">
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-amber/30 via-transparent to-teal/30 blur-lg" />
                <div className="relative rounded-2xl border border-border bg-surface2 p-1.5">
                  <div className="relative rounded-xl overflow-hidden bg-white">
                    <img
                      src={photo}
                      alt={profile.name}
                      className="w-full h-48 sm:h-64 object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface2 to-transparent" />
                  </div>
                </div>
                <span className="absolute -top-2 -left-2 w-3 h-3 border-t-2 border-l-2 border-amber rounded-tl" />
                <span className="absolute -bottom-2 -right-2 w-3 h-3 border-b-2 border-r-2 border-teal rounded-br" />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-14 scroll-mt-16">
      <SectionHeading n="01" title="About" />
      <div className="grid sm:grid-cols-[auto_1fr] gap-x-8 gap-y-3 font-mono text-sm sm:text-base">
        <span className="text-teal">const</span>
        <p className="text-ink leading-relaxed">
          developer = {"{"} <br />
          &nbsp;&nbsp;role:{" "}
          <span className="text-amber">"MERN Stack Developer"</span>,<br />
          &nbsp;&nbsp;stage:{" "}
          <span className="text-amber">"early career, building in public"</span>
          ,<br />
          &nbsp;&nbsp;focus:{" "}
          <span className="text-amber">
            "shipping full projects end-to-end — frontend, backend, database, deployment"
          </span>
          ,<br />
          &nbsp;&nbsp;projectsShipped:{" "}
          <span className="text-teal">{projects.length + 1}+</span>
          <br />
          {"}"}
        </p>
      </div>
      <p className="mt-6 text-muted font-body text-sm sm:text-base leading-relaxed max-w-2xl">
        I learn by building. Most of what's below started as a small React
        exercise and grew into a habit of finishing things — wiring up a
        backend, connecting a real database, and pushing it live instead of
        leaving it on localhost.
      </p>
    </section>
  );
}

function SectionHeading({ n, title }) {
  return (
    <div className="flex items-baseline gap-3 mb-8">
      <span className="font-mono text-xs text-muted">{n}</span>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
        {title}
      </h2>
      <div className="flex-1 h-px bg-border ml-2" />
    </div>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="max-w-5xl mx-auto px-6 py-14 scroll-mt-16"
    >
      <SectionHeading n="02" title="Skills" />
      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s.name}
            className="flex items-center gap-2 font-mono text-sm px-3.5 py-2 rounded-md border border-border bg-surface hover:border-muted transition-colors"
          >
            <span className={`w-2 h-2 rounded-full ${DOT[s.group]}`} />
            {s.name}
          </span>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-14 scroll-mt-16">
      <div className="rounded-lg border border-border bg-surface overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface2">
          <span className="font-mono text-xs text-muted">
            {featured.file}
          </span>
          <span className="font-mono text-[11px] text-teal flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            {featured.status}
          </span>
        </div>
        <div className="p-6 sm:p-10 grid md:grid-cols-[1fr_auto] gap-8">
          <div>
            <span className="font-mono text-xs text-amber">
              // featured project
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-2">
              {featured.name}
            </h3>
            <p className="mt-3 text-muted font-body text-sm sm:text-base leading-relaxed max-w-xl">
              {featured.description}
            </p>
            <ul className="mt-5 space-y-2">
              {featured.highlights.map((h) => (
                <li
                  key={h}
                  className="font-mono text-xs sm:text-sm text-muted flex gap-2"
                >
                  <span className="text-teal shrink-0">✓</span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {featured.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-1 rounded border border-border text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex md:flex-col gap-3 md:justify-center">
            <a
              href={featured.live}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-md bg-amber text-bg font-medium text-sm text-center hover:bg-amber/90 transition-colors"
            >
              Live demo ↗
            </a>
            <a
              href={featured.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-md border border-border text-ink font-medium text-sm text-center hover:border-teal hover:text-teal transition-colors"
            >
              Source ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p }) {
  return (
    <a
      href={p.github}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-lg border border-border bg-surface p-5 hover:border-teal/60 transition-colors"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-muted group-hover:text-teal transition-colors">
          {p.name.toLowerCase().replace(/\s+/g, "-")}.jsx
        </span>
        <span className="font-mono text-xs text-muted group-hover:text-teal transition-colors">
          ↗
        </span>
      </div>
      <h3 className="font-display text-lg font-semibold text-ink mt-3">
        {p.name}
      </h3>
      <p className="mt-2 text-muted font-body text-sm leading-relaxed">
        {p.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] px-2 py-0.5 rounded border border-border text-muted"
          >
            {t}
          </span>
        ))}
      </div>
    </a>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-6 py-14 scroll-mt-16"
    >
      <SectionHeading n="03" title="Other projects" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-14 scroll-mt-16"
    >
      <SectionHeading n="04" title="Contact" />
      <div className="rounded-lg border border-border bg-surface p-6 sm:p-10 font-mono text-sm sm:text-base">
        <p className="text-muted">
          <span className="text-teal">$</span> ./get-in-touch.sh
        </p>
        <p className="mt-4 text-ink">
          Open to internships and full-stack developer roles.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="px-4 py-2.5 rounded-md bg-amber text-bg font-medium hover:bg-amber/90 transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-md border border-border text-ink hover:border-teal hover:text-teal transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-md border border-border text-ink hover:border-amber hover:text-amber transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-10 border-t border-border">
      <p className="font-mono text-xs text-muted text-center">
        built by {profile.name} · React + Tailwind · deployed on Vercel
      </p>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-bg text-ink font-body">
      <TabBar active={active} onSelect={scrollTo} />
      <Hero />
      <About />
      <Skills />
      <Featured />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
