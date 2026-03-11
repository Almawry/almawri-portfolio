import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import { skills, expertise } from '../data/projects';

function Skills() {
  const { lang } = useLanguage();
  const t = translations[lang].skillsSection;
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
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="skills-layout fade-in">
          {/* Column 2 (Right on Desktop): Expertise */}
          <div className="skills-column skills-right fade-in">
            <h3 className="column-title">
              <i className="fas fa-star title-icon"></i>
              {t.expertiseTitle}
            </h3>
            <div className="expertise-grid">
              {expertise.map((item) => (
                <div key={item.id} className="expertise-item">
                  <div className="expertise-icon">
                    <i className={item.icon}></i>
                  </div>
                  <div className="expertise-info">
                    <h4>{lang === 'ar' ? item.title : item.titleEn || item.title}</h4>
                    <p>{lang === 'ar' ? item.description : item.descriptionEn || item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 1 (Left on Desktop): Tech Stack Categories */}
          <div className="skills-column skills-left fade-in">
            <h3 className="column-title">
              <i className="fas fa-layer-group title-icon"></i>
              {t.techTitle}
            </h3>
            <div className="tech-categories">
              {Object.keys(skills).map((key) => (
                <div key={key} className="tech-category-box">
                  <div className="category-header">
                    <i className={skills[key].icon}></i>
                    <span>{t.categories?.[key] || skills[key].title}</span>
                  </div>
                  <div className="tech-badges">
                    {skills[key].items.map((skill, i) => (
                      <span key={i} className="tech-badge">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
