import { Cards, Faq } from '../components/Blocks.jsx';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/productUtils.js';

function AccountContent() {
  const { user, setUser, orders, favorites } = useShop();
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2 || !form.email.includes('@')) {
      setError('Введите имя и e-mail.');
      return;
    }
    setUser(form);
    setError('');
  }

  const field = (name, label, type) => (
    <label className="order-form__label">{label}
      <input className="order-form__input" type={type} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
    </label>
  );

  if (!user) {
    return (
      <section className="section account">
        <h1 className="section__title">Вход в личный кабинет</h1>
        <form className="info-card" onSubmit={handleSubmit} noValidate>
          {field('name', 'Имя', 'text')}
          {field('email', 'E-mail', 'email')}
          {error && <small className="field-error">{error}</small>}
          <button type="submit" className="button button--primary">Войти</button>
          <small>Демо-вход: пароль не нужен.</small>
        </form>
      </section>
    );
  }

  return (
    <section className="section account">
      <h1 className="section__title">Личный кабинет</h1>
      <div className="info-card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p><Link to="/favorites">В избранном: {favorites.length}</Link></p>
        <button type="button" className="button button--secondary" onClick={() => setUser(null)}>Выйти</button>
      </div>
      <h2>Мои заказы</h2>
      {orders.length === 0 && <p>Заказов пока нет. <Link to="/catalog">Перейти в каталог</Link></p>}
      {orders.map((order) => (
        <article key={order.id} className="info-card">
          <h3>Заказ №{order.id} от {order.date}</h3>
          <p>Товаров: {order.count}, сумма: {formatPrice(order.total)}</p>
        </article>
      ))}
    </section>
  );
}

export default function AccountPage() {
  return (
    <>
      <AccountContent />
      <Cards title="Возможности кабинета" items={[
        ['История заказов', 'Все оформленные заказы с датой и суммой.'],
        ['Избранное', 'Быстрый переход к отложенным товарам.', '/favorites'],
        ['Корзина', 'Продолжите оформление покупки.', '/cart'],
        ['Поддержка', 'Задайте вопрос о своём заказе.', '/contacts']
      ]} />
      <Faq title="Безопасность" items={[
        ['Нужен ли пароль?', 'Нет, это демонстрационный вход.'],
        ['Где хранятся данные?', 'Только в вашем браузере.'],
        ['Как выйти?', 'Нажмите «Выйти» в кабинете.']
      ]} />
    </>
  );
}
