import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contactSection;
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

  const contactLinks = [
    {
      href: 'mailto:almawry774@gmail.com',
      icon: 'fas fa-envelope',
      label: t.email
    },
    {
      href: 'https://wa.me/967778029029',
      icon: 'fab fa-whatsapp',
      label: t.whatsapp
    },
    {
      href: 'https://github.com/Almawry',
      icon: 'fab fa-github',
      label: 'GitHub'
    }
  ];

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="section-header fade-in">
          <h2 className="section-title">{t.title}</h2>
        </div>
        <div className="contact-content fade-in">
          <div className="contact-links">
            {contactLinks.map((link, index) => {
              const isMailto = link.href.startsWith('mailto:');
              return (
                <a
                  key={index}
                  href={link.href}
                  className="contact-link"
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                >
                  <i className={link.icon}></i>
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
          <p className="contact-cta">
            {t.cta}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
