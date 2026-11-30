import Nav from "./components/Nav.jsx";
import Projects from "./components/Projects.jsx";
import { profile, links, skills } from "./data.js";

export default function App() {
  return (
    <div className="wrap">
      <Nav />

      <header className="hero">
        <p className="tag mono">Front-end and game developer in {profile.location}</p>
        <h1>{profile.headline}</h1>
        <div className="about-home" id="about">
          <h2>About me</h2>
          <p>{profile.about}</p>
        </div>
      </header>

      <Projects />

      <section id="skills" className="section">
        <h2>Skills and Tools</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="mono">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p className="big">Hiring, collaborating, or want to talk games? Send me an email.</p>
        <a className="btn" href={`mailto:${profile.email}`}>Email {profile.email}</a>
        <div className="social">
          {links.map((l) => (
            <a key={l.label} className="btn outline" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React and Vite</span>
      </footer>
    </div>
  );
}
