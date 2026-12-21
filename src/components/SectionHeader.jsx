export default function SectionHeader({ num, label }) {
  return (
    <div className="section-head" data-reveal>
      <span className="section-head__num">{num}</span>
      <span className="section-head__dot" aria-hidden="true" />
      <span className="section-head__label">{label}</span>
      <span className="section-head__line" aria-hidden="true" />
    </div>
  );
}
