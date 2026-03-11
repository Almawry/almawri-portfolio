import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';
import profileImage from '../assets/images/profile.png';

function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const heroRef = useRef(null);
  const [imageError, setImageError] = useState(false);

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

    const elements = heroRef.current?.querySelectorAll('.fade-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-content fade-in">
        <div className="profile-image">
          {!imageError ? (
            <img
              src={profileImage}
              alt={t.name}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="profile-placeholder">
              <i className="fas fa-user"></i>
            </div>
          )}
        </div>
        <h1 className="hero-name">{t.name}</h1>
        <p className="hero-title">{t.title}</p>
        <h2 className="hero-headline">{t.headline}</h2>
        <p className="hero-subheadline">{t.subheadline}</p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">{t.ctaPortfolio}</a>
          <a href="#contact" className="btn btn-secondary">{t.ctaContact}</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
