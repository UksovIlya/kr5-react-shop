import { Heart, Moon, ShoppingCart, Sun, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { useShop } from '../context/ShopContext.jsx';

const links = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/about', 'О нас'],
  ['/contacts', 'Контакты']
];

function IconLink({ to, label, count, children }) {
  return (
    <NavLink to={to} className={({ isActive }) => `icon-button${isActive ? ' icon-button--active' : ''}`} aria-label={count ? `${label}: ${count}` : label} title={label}>
      {children}
      {count > 0 && <span className="icon-button__badge">{count}</span>}
    </NavLink>
  );
}

export default function Header() {
  const { cart, favorites, theme, toggleTheme } = useShop();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const themeLabel = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Logo />
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {links.map(([to, text]) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => `site-nav__link${isActive ? ' site-nav__link--active' : ''}`}>
                  {text}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <IconLink to="/favorites" label="Избранное" count={favorites.length}><Heart size={20} /></IconLink>
          <IconLink to="/cart" label="Корзина" count={cartCount}><ShoppingCart size={20} /></IconLink>
          <IconLink to="/account" label="Личный кабинет"><User size={20} /></IconLink>
          <button type="button" className="icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
