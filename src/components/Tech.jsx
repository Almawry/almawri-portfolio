import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import TechCard from './TechCard';

function Tech() {
  const { lang } = useLanguage();
  const t = translations[lang].techSection;
  const sectionRef = useRef(null);

  const technologies = [
    {
      icon: 'fab fa-php',
      title: 'PHP / Laravel',
      description: lang === 'ar' ? 'تطوير تطبيقات ويب متكاملة باستخدام إطار عمل Laravel مع نظام MVC' : 'Developing integrated web applications using Laravel with MVC architecture'
    },
    {
      icon: 'fab fa-js',
      title: 'JavaScript / React',
      description: lang === 'ar' ? 'تطوير واجهات مستخدم تفاعلية وحلول Frontend حديثة' : 'Developing interactive user interfaces and modern frontend solutions'
    },
    {
      icon: 'fas fa-mobile-screen',
      title: 'Flutter',
      description: lang === 'ar' ? 'تطوير تطبيقات موبايل متعددة المنصات بأداء عالي' : 'Developing high-performance cross-platform mobile applications'
    },
    {
      icon: 'fas fa-database',
      title: 'MySQL',
      description: lang === 'ar' ? 'تصميم وإدارة قواعد البيانات مع تحسين الأداء' : 'Database design and management with performance optimization'
    },
    {
      icon: 'fab fa-html5',
      title: 'HTML / CSS',
      description: lang === 'ar' ? 'تصميم واجهات مستخدم متجاوبة وعصرية' : 'Designing responsive and modern user interfaces'
    },
    {
      icon: 'fab fa-git-alt',
      title: 'Git / DevOps',
      description: lang === 'ar' ? 'إدارة الإصدارات ونشر التطبيقات بشكل احترافي' : 'Professional version control and application deployment'
    }
  ];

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
    <section className="tech" id="tech" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">{t.title}</h2>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <TechCard
              key={index}
              icon={tech.icon}
              title={tech.title}
              description={tech.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Tech;
