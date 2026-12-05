import photo from './assets/photo.jpg';
import {
  profile, facts, about, experience, featuredProject as fp, projects, skills, education,
} from './data.js';

const nav = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['education', 'Education'],
];

const External = ({ href, children, className }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
);

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="top">
        <div className="wrap top-inner">
          <a href="#main" className="brand">{profile.name}</a>
          <nav aria-label="Sections">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <a className="btn btn-primary btn-sm" href="#contact">Contact</a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="hero-role">{profile.role}</p>
              <h1>{profile.name}</h1>
              <p className="hero-tagline">{profile.tagline}</p>
              <div className="actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>Get in touch</a>
                {profile.cv && <a className="btn btn-outline" href={profile.cv} download>Download CV</a>}
                <External className="btn btn-outline" href={profile.linkedin}>LinkedIn</External>
                <External className="btn btn-outline" href={profile.github}>GitHub</External>
              </div>
            </div>
            <img className="hero-photo" src={photo} alt={`Portrait of ${profile.name}`} width="320" height="320" />
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="wrap">
            <h2>About</h2>
            <div className="about-grid">
              <div className="prose">
                {about.map((p) => <p key={p}>{p}</p>)}
              </div>
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section alt">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="timeline">
              {experience.map((job) => (
                <article className="job" key={job.title}>
                  <div className="job-head">
                    <div>
                      <h3>{job.title}</h3>
                      <p className="muted">{job.org}, {job.place}</p>
                    </div>
                    <p className="date">{job.dates}</p>
                  </div>
                  <ul className="list">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="wrap">
            <h2>Projects</h2>

            <article className="card featured">
              <div className="featured-head">
                <div>
                  <p className="badge">Featured project</p>
                  <h3>{fp.name}</h3>
                  <p className="muted">{fp.subtitle}</p>
                </div>
                <p className="date">{fp.date}</p>
              </div>
              <p className="featured-summary">{fp.summary}</p>
              <dl className="figures">
                {fp.figures.map((f) => (
                  <div key={f.label}>
                    <dd>{f.value}</dd>
                    <dt>{f.label}</dt>
                  </div>
                ))}
              </dl>
              <ul className="list">{fp.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="card-foot">
                <ul className="tags" aria-label="Technologies">
                  {fp.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                {fp.links.map((l) => (
                  <External key={l.href} className="link" href={l.href}>{l.label}</External>
                ))}
              </div>
            </article>

            <div className="project-grid">
              {projects.map((p) => (
                <article className="card" key={p.name}>
                  <p className="date">{p.meta}</p>
                  <h3>{p.name}</h3>
                  <p className="card-text">{p.text}</p>
                  <ul className="tags" aria-label="Technologies">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section alt">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="skills">
              {skills.map((g) => (
                <div className="skill-group" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="tags">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="wrap">
            <h2>Education</h2>
            <div className="edu">
              {education.map((e) => (
                <article className="edu-item" key={e.title}>
                  <div className="job-head">
                    <div>
                      <h3>{e.title}</h3>
                      <p className="muted">{e.org}</p>
                    </div>
                    <p className="date">{e.dates}</p>
                  </div>
                  {e.note && <p className="edu-note">{e.note}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div>
              <h2>Let’s work together</h2>
              <p>I’m open to software engineering, Salesforce and SAP roles in Dhaka. Email is the quickest way to reach me.</p>
            </div>
            <div className="contact-list">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <External href={profile.linkedin}>LinkedIn</External>
              <External href={profile.github}>GitHub</External>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}
