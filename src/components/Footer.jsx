import { Link } from 'react-router-dom';
import ContactList from './ContactList.jsx';
import Logo from './Logo.jsx';
import Socials from './Socials.jsx';
import { site } from '../utils/siteInfo.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer__grid">
        <div>
          <Logo />
          <p>{site.about}</p>
        </div>
        <nav aria-label="Навигация в подвале">
          <h2>Навигация</h2>
          <ul className="contact-list">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/about">О нас</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Контакты</h2>
          <ContactList />
        </div>
        <div>
          <h2>Мы в соцсетях</h2>
          <Socials />
        </div>
      </div>
      <p className="footer__copy">© 2026 {site.name}. Все права защищены.</p>
    </footer>
  );
}
