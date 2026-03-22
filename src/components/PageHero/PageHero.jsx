import './PageHero.css';

function PageHero({ badge, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="page-hero-grid"></div>
      <div className="page-hero-inner">
        <div className="page-hero-badge">
          <span className="page-hero-badge-dot"></span> {badge}
        </div>
        <h1>{title}</h1>
        <p className="page-hero-sub">{subtitle}</p>
      </div>
    </section>
  );
}

export default PageHero;
