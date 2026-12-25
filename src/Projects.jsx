import { useEffect, useRef, useState } from 'react';
import { projects } from './data';

// On large screens the section is pinned (see index.css) and scrolling through `track`
// steps from the first project to the last. Small screens show a plain list instead.
const Projects = () => {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const { top, height } = track.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      track.current.style.setProperty('--progress', progress);
      setActive(Math.min(projects.length - 1, Math.floor(progress * projects.length)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const isPinned = () => track.current.offsetHeight > track.current.firstChild.offsetHeight;

  const show = (index, behavior) => {
    const { top, height } = track.current.getBoundingClientRect();
    const middle = ((index + 0.5) / projects.length) * (height - window.innerHeight);
    window.scrollTo({ top: window.scrollY + top + middle, behavior });
  };

  return (
    <section id="projects" ref={track} style={{ '--count': projects.length }}>
      <div className="stage">
        <h2>Projects</h2>
        <div className="projects">
          <ul>
            {projects.map((project, index) => (
              <li
                key={project.title}
                style={{ '--hue': project.color }}
                className={index === active ? 'active' : undefined}
                onClick={(event) => {
                  if (index === active || !isPinned()) return;
                  event.preventDefault();
                  show(index);
                }}
                onFocus={(event) => {
                  // Keyboard users reach every project without scrolling.
                  if (index !== active && isPinned() && event.target.matches(':focus-visible')) show(index, 'instant');
                }}
              >
                <img src={project.image} alt="" loading="lazy" />
                <h3><a href={project.live ?? project.code}>{project.title}</a></h3>
                <div className="details">
                  <div>
                    <p>{project.text}</p>
                    <p className="tech">{project.tech}</p>
                    <p className="actions">
                      {project.live && <a href={project.live} aria-label={`${project.title} live site`}>Live site</a>}
                      {project.code && <a href={project.code} aria-label={`${project.title} on GitHub`}>GitHub</a>}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="preview" aria-hidden="true">
            {projects.map((project, index) => (
              <img key={project.title} src={project.image} alt="" className={index === active ? 'active' : undefined} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
