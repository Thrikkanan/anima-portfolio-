import { content } from '../data/content.js';
import SectionHeader from './SectionHeader.jsx';
import ProjectArt from './ProjectArt.jsx';

export default function Work() {
  const { projects } = content;

  return (
    <section id="work" className="section work">
      <div className="container">
        <SectionHeader num="03" label="Selected work" />

        <div className="work__head">
          <h2 className="h2" data-reveal>
            My <span className="grad-text">Work</span>
          </h2>
          <p className="work__note mono" data-reveal style={{ '--d': '120ms' }}>
            ({String(projects.length).padStart(2, '0')}) Selected projects
            <br />
            2023 — 2025
          </p>
        </div>

        <div className="work__grid">
          {projects.map((project, i) => {
            const external = /^https?:\/\//.test(project.href);
            return (
              <a
                key={project.title}
                className={`project ${project.wide ? 'project--wide' : ''}`}
                href={project.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                data-reveal
                data-cursor-label="VIEW"
                style={{ '--d': `${(i % 2) * 110}ms` }}
                aria-label={`${project.title} — ${project.category}`}
              >
                <div className="project__cover">
                  <ProjectArt
                    variant={project.art}
                    uid={`pa-${i}`}
                    lines={project.artLines}
                    label={project.artLabel}
                  />
                  <span className="project__num">
                    {String(i + 1).padStart(2, '0')} / {project.year}
                  </span>
                  <span className="project__arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="project__info">
                  <div className="project__meta">
                    <h3 className="project__title">{project.title}</h3>
                    <p className="project__cat">{project.category}</p>
                  </div>
                  <ul className="project__stack" aria-label="Tools and features">
                    {project.tech.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
