"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Moon,
  Sun, X, Code2, GraduationCap, BriefcaseBusiness, Award
} from "lucide-react";

const profile = {
  name: "Your Name",
  role: "Computer Science Student",
  location: "Your City, India",
  email: "your.email@example.com",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  intro: "I build thoughtful digital experiences and enjoy turning ideas into useful applications.",
  about: "I am a computer science student interested in software development, problem-solving and learning new technologies. I enjoy building projects that help me apply what I learn."
};

const skills = [
  { group: "Languages", items: ["JavaScript", "Python", "Java", "C"] },
  { group: "Frontend", items: ["HTML", "CSS", "React", "Next.js"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] }
];

const projects = [
  {
    title: "Weather Prediction System",
    description: "A machine-learning project that predicts weather categories from temperature and humidity data.",
    tags: ["Python", "Pandas", "Scikit-learn", "Tkinter"],
    github: "https://github.com/",
    demo: ""
  },
  {
    title: "SafePay – UPI Fraud Reporting",
    description: "A web application concept for submitting and tracking reports related to suspicious UPI transactions.",
    tags: ["JavaScript", "Node.js", "Express"],
    github: "https://github.com/",
    demo: ""
  },
  {
    title: "Personal Portfolio",
    description: "A responsive portfolio website to present my profile, skills, projects and achievements.",
    tags: ["Next.js", "React", "CSS"],
    github: "https://github.com/",
    demo: ""
  }
];

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-description">{text}</p>}
    </div>
  );
}

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const navItems = ["About", "Skills", "Projects", "Education", "Achievements", "Contact"];

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete all fields.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return (
    <main className={dark ? "site dark" : "site light"}>
      <header className="topbar">
        <a className="brand" href="#home">YN<span>.</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="availability"><span /> OPEN TO LEARNING & OPPORTUNITIES</p>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>{profile.name}<span>.</span></h1>
          <h2>{profile.role}</h2>
          <p className="hero-text">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button secondary" href="#contact">Contact me <Mail size={17} /></a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <span><span className="location-dot" /> {profile.location}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="profile-card">
            <div className="profile-avatar">YN</div>
            <p className="card-label">BUILD • LEARN • CREATE</p>
            <h3>Curious mind.<br />Practical builder.</h3>
            <p>Turning ideas into projects, one step at a time.</p>
            <div className="card-bottom"><Code2 size={17} /> <span>PORTFOLIO / 2026</span></div>
          </div>
          <div className="floating-chip chip-one"><Code2 size={15} /> Developer</div>
          <div className="floating-chip chip-two"><GraduationCap size={16} /> Student</div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={16} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap content-section" id="about">
        <SectionTitle eyebrow="01 / ABOUT ME" title="A little about me" text="The person behind the code." />
        <div className="about-grid">
          <div className="about-main">
            <h3>Learning by building.</h3>
            <p>{profile.about}</p>
            <p>My goal is to strengthen my development skills, work with collaborative teams and create technology that solves real problems.</p>
          </div>
          <div className="quick-facts">
            <div><GraduationCap /><span><small>EDUCATION</small>Computer Science</span></div>
            <div><Code2 /><span><small>FOCUS</small>Software Development</span></div>
            <div><BriefcaseBusiness /><span><small>LOOKING FOR</small>Internships & Projects</span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <SectionTitle eyebrow="02 / WHAT I USE" title="Skills & tools" text="Technologies I have worked with or am currently learning. Edit this list to match your actual experience." />
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.group}>
              <h3>{skill.group}</h3>
              <div className="tag-list">{skill.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap content-section" id="projects">
        <SectionTitle eyebrow="03 / SELECTED WORK" title="Projects" text="A few things I have built and explored." />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-top"><span>0{index + 1} / PROJECT</span><Code2 size={20} /></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap content-section" id="education">
        <SectionTitle eyebrow="04 / MY JOURNEY" title="Education" />
        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div><p className="timeline-date">CURRENT</p><h3>Bachelor's Degree – Computer Science</h3><p>Your College / University · Add your expected graduation year</p></div>
          </div>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <div><p className="timeline-date">PREVIOUS</p><h3>Pre-University / Higher Secondary</h3><p>Your School / College · Add your completion year</p></div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="achievements">
        <SectionTitle eyebrow="05 / HIGHLIGHTS" title="Achievements & activities" text="Add certificates, awards, competitions and extracurricular activities here." />
        <div className="achievement-card">
          <Award size={24} />
          <div><h3>Your achievement goes here</h3><p>Add a short description, organization and year. Duplicate this card to include more achievements.</p></div>
          <span className="achievement-year">2026</span>
        </div>
      </section>

      <section className="section-wrap content-section contact-section" id="contact">
        <SectionTitle eyebrow="06 / GET IN TOUCH" title="Let's connect" text="Have a project, opportunity or question? Send me a message." />
        <div className="contact-grid">
          <div className="contact-copy">
            <h3>I'm always happy to connect.</h3>
            <p>Reach out by email or connect with me on my professional profiles.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
            <div className="contact-social">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight size={15} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label>
            <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
            <label>Message<textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message..." /></label>
            <button className="button primary submit-button" type="submit">Prepare email <ArrowUpRight size={17} /></button>
            {status && <p className="form-status" role="status">{status}</p>}
            <p className="form-note">This form opens your default email application; it does not send messages to a server.</p>
          </form>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">YN<span>.</span></a>
        <p>Designed & built with care · {new Date().getFullYear()}</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
