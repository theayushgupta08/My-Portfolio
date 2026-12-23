/* eslint-disable react/prop-types */
import { Analytics } from '@vercel/analytics/react';
import { awards, certificates, education, email, experience, links, projects, skills } from './data';

const Links = ({ items }) => (
  <p className="links">
    {items.map(({ name, url }) => <a key={name} href={url}>{name}</a>)}
  </p>
);

const Section = ({ title, items, children }) => (
  <section>
    <h2>{title}</h2>
    {children}
    {items && (
      <ul>
        {items.map((item) => (
          <li key={item.title}>
            <div className="row">
              <h3>{item.url ? <a href={item.url}>{item.title}</a> : item.title}</h3>
              {item.date && <span>{item.date}</span>}
              {item.demo && <a href={item.demo} aria-label={`${item.title} live demo`}>Demo</a>}
            </div>
            {item.text && <p>{item.text}</p>}
          </li>
        ))}
      </ul>
    )}
  </section>
);

const App = () => (
  <main>
    <header>
      <h1>Ayush Gupta</h1>
      <p>
        Software engineer in Pune, India. I work on full-stack development and
        machine learning.
      </p>
      <Links items={links} />
    </header>

    <Section title="Experience" items={experience} />
    <Section title="Projects" items={projects} />
    <Section title="Skills"><p>{skills}</p></Section>
    <Section title="Education" items={education} />
    <Section title="Awards" items={awards} />
    <Section title="Certificates" items={certificates} />
    <Section title="Contact"><p><a href={`mailto:${email}`}>{email}</a></p></Section>

    <Analytics />
  </main>
);

export default App;
