import { Analytics } from '@vercel/analytics/react';
import Activity from './Activity';
import Projects from './Projects';
import Timeline from './Timeline';
import { activity, education, email, experience, links, location, name, resume, summary, title } from './data';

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
        {/* One element per letter, so each can change colour on its own. */}
        <h1 aria-label={name}>
          {[...name].map((letter, index) => <span key={index} aria-hidden="true">{letter}</span>)}
        </h1>
        <div className="intro">
          <p className="role">{title}<br />{location}</p>
          <p className="summary">{summary}</p>
          <p className="resume"><a className="button" href={resume}>View resume</a></p>
        </div>
        <Timeline />
      </div>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((job) => (
          <article className="job" key={job.place}>
            <div>
              <h3>{job.place.split(',')[0]}</h3>
              <p className="post">{job.title}</p>
              <p className="muted">{job.date}</p>
            </div>
            <ul>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <Projects />

      {activity.map((item) => <Activity key={item.source} {...item} />)}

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
