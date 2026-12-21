import { content } from '../data/content.js';
import SectionHeader from './SectionHeader.jsx';
import ProjectArt from './ProjectArt.jsx';

function ProjectInfo({ project }) {
  return (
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
  );
}

export default function Work() {
  const { projects } = content;
  const base = import.meta.env.BASE_URL;
  const years = projects.map((p) => Number(p.year)).filter(Boolean);
  const yearRange = years.length
    ? `${Math.min(...years)} — ${Math.max(...years)}`
    : '2023 — 2026';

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
            {yearRange}
          </p>
        </div>

        <div className="work__grid">
          {projects.map((project, i) => {
            const delay = { '--d': `${(i % 2) * 110}ms` };
            const cardClass = `project ${project.wide ? 'project--wide' : ''}${project.video ? ' project--video' : ''}`;

            /* Video project: autoplay silently on loop right inside the card.
               Uses <article> (not a link) so the video controls stay clickable. */
            if (project.video) {
              return (
                <article key={project.title} className={cardClass} data-reveal style={delay}>
                  <div className="project__cover">
                    <video
                      className="project__video"
                      src={`${base}${project.video}`}
                      poster={project.poster ? `${base}${project.poster}` : undefined}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      aria-label={`${project.title} — ${project.category}`}
                    />
                    <span className="project__num">
                      {String(i + 1).padStart(2, '0')} / {project.year}
                    </span>
                  </div>
                  <ProjectInfo project={project} />
                </article>
              );
            }

            /* Normal project: link card with generative cover art */
            const external = /^https?:\/\//.test(project.href);
            return (
              <a
                key={project.title}
                className={cardClass}
                href={project.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                data-reveal
                data-cursor-label="VIEW"
                style={delay}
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
                <ProjectInfo project={project} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
