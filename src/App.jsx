import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Timeline from './Timeline';
import { education, email, experience, links, location, name, projects, summary, title } from './data';

const Projects = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects">
        <ul>
          {projects.map((project, index) => (
            <li key={project.title} className={index === active ? 'active' : undefined}>
              <a
                href={project.url}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <img src={project.image} alt="" loading="lazy" />
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <p className="meta">
                  <span>{project.tech}</span>
                  <span className="go">View on GitHub</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
        <div className="preview" aria-hidden="true">
          {projects.map((project, index) => (
            <img key={project.title} src={project.image} alt="" className={index === active ? 'active' : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
};

const App = () => (
  <>
    <header className="top">
      <nav aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
      </nav>
      <a className="button" href={`mailto:${email}`}>Email me</a>
    </header>

    <main>
      <div className="hero">
        <h1>{name}</h1>
        <div className="intro">
          <p className="role">{title}<br />{location}</p>
          <p className="summary">{summary}</p>
        </div>
        <Timeline />
      </div>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article className="job" key={job.place}>
            <div>
              <h3>{job.place.split(',')[0]}</h3>
              <p>{job.title}</p>
              <p className="muted">{job.date}</p>
            </div>
            <ul>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <Projects />

      <section id="education">
        <h2>Education</h2>
        <div className="schools">
          {education.map((school) => (
            <article key={school.title}>
              <p className="grade">{school.grade}</p>
              <h3>{school.title}</h3>
              <p>{school.place}</p>
              <p className="muted">{school.date}</p>
            </article>
          ))}
        </div>
      </section>
    </main>

    <footer>
      <a className="email" href={`mailto:${email}`}>{email}</a>
      <p>
        {links.map(({ text, url }) => <a key={text} href={url}>{text}</a>)}
      </p>
    </footer>

    <Analytics />
  </>
);

export default App;
