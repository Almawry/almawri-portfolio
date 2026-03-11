import { useLanguage } from '../context/LanguageContext';

function Footer() {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} {lang === 'ar' ? 'م. محمد الماوري' : 'M. Almawri'}. {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
      </div>
    </footer>
  );
}

export default Footer;
