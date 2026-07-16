import data from "./portfolio-data.json";
import ThemeToggle from "./theme-toggle";

const featuredSkills = [
  "Python",
  "Applied AI",
  "Django",
  "JavaScript",
  "Node.js",
  "Java",
  "SQL",
  "Cyber Security",
];

const skillSignals = [
  "Code craft",
  "AI systems",
  "Product stack",
  "Data layer",
  "Secure flow",
  "CS base",
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18">
      <path d="M4 14 14 4M6 4h8v8" />
    </svg>
  );
}

export default function Home() {
  const { profile, projects, education, skills, leadership } = data;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sheikh Muhammad Mehdi Raza, home">
          mehdi<span>.</span>
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="header-status" href={`mailto:${profile.email}`}>
            <span aria-hidden="true" />
            Available
          </a>
          <ThemeToggle />
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{profile.role}</p>
            <h1 id="hero-title">
              <span>Sheikh Muhammad</span>
              <span className="hero-name-accent">Mehdi Raza.</span>
            </h1>
            <p className="hero-intro">{profile.intro}</p>
            <p className="hero-profile-line">{profile.location} - {profile.availability}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a
                className="button button-secondary"
                href="/Sheikh_Mehdi_Raza_Internship_CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View CV
              </a>
            </div>
            <div className="hero-meta" aria-label="Profile details">
              <span>{profile.location}</span>
              <span>CGPA {profile.cgpa}</span>
              <span>{profile.availability}</span>
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <div className="orbit-core">
              <span className="orbit-code">MR</span>
              <span className="orbit-label">Build - learn - iterate</span>
            </div>
            <span className="orbit-node orbit-node-one">AI</span>
            <span className="orbit-node orbit-node-two">WEB</span>
            <span className="orbit-node orbit-node-three">DATA</span>
          </div>
        </section>

        <div className="skill-rail" aria-label="Featured technologies">
          <div className="skill-rail-track">
            {[...featuredSkills, ...featuredSkills].map((skill, index) => (
              <span key={`${skill}-${index}`} aria-hidden={index >= featuredSkills.length}>
                {skill}<b aria-hidden="true">/</b>
              </span>
            ))}
          </div>
        </div>

        <section className="section projects-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 id="work-title">Projects built end to end.</h2>
            </div>
            <p>
              Five academic and personal builds spanning applied AI, backend systems,
              and interactive web products.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project" key={project.name}>
                <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="project-title-wrap">
                  <p>{project.type}</p>
                  <h3>{project.name}</h3>
                </div>
                <div className="project-story">
                  <p>{project.description}</p>
                  <p className="project-outcome">{project.outcome}</p>
                  <ul aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading about-heading">
            <div>
              <p className="section-kicker">About me</p>
              <h2 id="about-title">Curiosity turned into working software.</h2>
            </div>
            <p>{profile.summary}</p>
          </div>

          <div className="education-grid">
            <div className="education-intro">
              <span className="education-mark">3.65</span>
              <p>Current CGPA at COMSATS University Lahore</p>
            </div>
            <div className="education-list">
              <p className="micro-label">Education</p>
              {education.map((item) => (
                <article key={`${item.degree}-${item.school}`}>
                  <div>
                    <h3>{item.degree}</h3>
                    <p>{item.school}</p>
                    {item.detail ? <span>{item.detail}</span> : null}
                  </div>
                  <p>{item.period}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Toolkit</p>
              <h2 id="skills-title">A foundation across code, data, and systems.</h2>
            </div>
            <p>
              I choose tools around the problem, with a strong base in programming
              fundamentals and full-cycle development.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((group, index) => (
<article className="skill-card" key={group.category}>
                <div className="skill-card-top">
                  <span className="skill-card-signal">{skillSignals[index]}</span>
                  <span className="skill-card-count">{group.items.length} skills</span>
                </div>
                <h3>{group.category}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="leadership-band" aria-labelledby="leadership-title">
          <p className="section-kicker">Beyond the code</p>
          <div>
            <h2 id="leadership-title">{leadership.role}</h2>
            <p>{leadership.organization} - {leadership.year}</p>
          </div>
          <p>{leadership.description}</p>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="section-kicker">Start a conversation</p>
          <h2 id="contact-title">Have an internship or project in mind?</h2>
          <a className="contact-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowIcon />
          </a>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>Call <ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">mehdi<span>.</span></a>
        <p>Computer Science - AI/ML - Full-Stack</p>
        <p>(c) {new Date().getFullYear()} {profile.shortName}</p>
      </footer>
    </>
  );
}
