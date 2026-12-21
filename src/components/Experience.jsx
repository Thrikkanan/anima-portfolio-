import { content } from '../data/content.js';
import SectionHeader from './SectionHeader.jsx';

export default function Experience() {
  const { experience } = content;

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeader num="02" label="What I do" />

        <div className="exp__head">
          <h2 className="h2" data-reveal>
            My career &amp;
            <br />
            <span className="grad-text">experience</span>
          </h2>
          <p className="exp__note mono" data-reveal style={{ '--d': '120ms' }}>
            A decade of turning ideas
            <br />
            into shipped products
          </p>
        </div>

        <ol className="timeline">
          {experience.map((job, i) => (
            <li
              className="timeline__item"
              key={`${job.company}-${job.period}`}
              data-reveal
              style={{ '--d': `${i * 90}ms` }}
            >
              <div className="timeline__year">{job.period}</div>
              <div className="timeline__marker" aria-hidden="true">
                <i />
              </div>
              <article className="timeline__card">
                <div className="timeline__card-top">
                  <span className="timeline__idx mono">0{i + 1}</span>
                  <span className="timeline__tag mono">{job.type}</span>
                </div>
                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__company">
                  <span>{job.company}</span>
                  <span className="sep" aria-hidden="true">
                    ·
                  </span>
                  <span>{job.location}</span>
                </p>
                <p className="timeline__desc">{job.description}</p>
                <ul className="timeline__tags">
                  {job.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
