function TechCard({ icon, title, description, delay }) {
  return (
    <div className="tech-card fade-in" style={{ transitionDelay: `${delay}s` }}>
      <div className="tech-card-icon">
        <i className={icon}></i>
      </div>
      <h3 className="tech-card-title">{title}</h3>
      <p className="tech-card-desc">{description}</p>
    </div>
  );
}

export default TechCard;
