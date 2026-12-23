/* eslint-disable react/prop-types */
import { Analytics } from '@vercel/analytics/react';
import { contacts, education, experience, name, projects, summary, title } from './data';

const Section = ({ title, children }) => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);

const Row = ({ left, right }) => (
  <div className="row">
    {left}
    <span>{right}</span>
  </div>
);

const App = () => (
  <main>
    <header>
      <h1>{name}</h1>
      <p className="title">{title}</p>
      <ul className="contacts">
        {contacts.map(({ text, url }) => (
          <li key={text}>{url ? <a href={url}>{text}</a> : text}</li>
        ))}
      </ul>
    </header>

    <Section title="Summary">
      <p>{summary}</p>
    </Section>

    <Section title="Professional Experience">
      {experience.map((job) => (
        <article key={job.place}>
          <Row left={<h3>{job.title}</h3>} right={job.date} />
          <p className="place">{job.place}</p>
          <ul>
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
    </Section>

    <Section title="Projects">
      {projects.map((project) => (
        <article key={project.title}>
          <Row
            left={<h3>{project.title}</h3>}
            right={<a href={project.url} aria-label={`${project.title} on GitHub`}>GitHub</a>}
          />
          <p className="place">{project.tech}</p>
          <p>{project.text}</p>
        </article>
      ))}
    </Section>

    <Section title="Education">
      {education.map((school) => (
        <article key={school.title}>
          <Row left={<h3>{school.title}</h3>} right={school.date} />
          <Row left={<p className="place">{school.place}</p>} right={school.grade} />
        </article>
      ))}
    </Section>

    <Analytics />
  </main>
);

export default App;
