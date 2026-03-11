import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { projects } from '../data/projects';

function ProjectCard({ project, index, lang }) {
  return (
    <div
      className="project-card fade-in"
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="project-image">
        <i className={`fas ${project.icon} project-icon`}></i>
      </div>
      <div className="project-content">
        <h3 className="project-title">{lang === 'ar' ? project.title : project.titleEn}</h3>
        <p className="project-desc">{lang === 'ar' ? project.description : project.descriptionEn || project.description}</p>
        <div className="project-tech">
          {project.tech.map((tech, i) => (
            <span key={i}>{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  const { lang } = useLanguage();
  const t = translations[lang].portfolioSection;
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="portfolio" id="portfolio" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
export { ProjectCard };
