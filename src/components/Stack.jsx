import { content } from '../data/content.js';
import SectionHeader from './SectionHeader.jsx';

function Marquee({ items, reverse = false }) {
  const loop = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
      <div className="marquee__track">
        {loop.map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`} aria-hidden={i >= items.length}>
            {item}
            <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Stack() {
  const { stack } = content;

  return (
    <section className="section stack" aria-label="Tools and skills">
      <div className="container">
        <SectionHeader num="04" label={stack.sectionLabel || 'My toolkit'} />
      </div>

      <div className="stack__ribbon" data-reveal>
        <Marquee items={stack.rowA} />
        <Marquee items={stack.rowB} reverse />
      </div>

      <div className="container">
        <div className="stack__groups">
          {stack.groups.map((group, gi) => (
            <div
              className="stack__group"
              key={group.title}
              data-reveal
              style={{ '--d': `${gi * 80}ms` }}
            >
              <h3>
                <span>0{gi + 1}</span>
                {group.title}
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
