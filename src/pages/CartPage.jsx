import { Cards, Faq } from '../components/Blocks.jsx';
import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import LoadState from '../components/LoadState.jsx';
import { getProducts } from '../api/productsApi.js';
import { useShop } from '../context/ShopContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { formatPrice, getCartDetails, promoCodes } from '../utils/productUtils.js';

function CartContent() {
  const { cart, changeQuantity, placeOrder, promo, setPromo } = useShop();
  const { data, isLoading, error, reload } = useAsync(getProducts, 'cart');
  const [code, setCode] = useState(promo);
  const [message, setMessage] = useState('');
  const [orderId, setOrderId] = useState(null);

  if (!data) return <LoadState isLoading={isLoading} error={error} onRetry={reload} />;
  const { items, sum, total } = getCartDetails(cart, data, promo);

  function applyPromo() {
    const value = code.trim().toUpperCase();
    setPromo(promoCodes[value] ? value : '');
    setMessage(promoCodes[value] ? `Промокод ${value} применён.` : 'Такого промокода нет.');
  }

  if (orderId) {
    return (
      <section className="section success" role="status">
        <CircleCheck size={64} />
        <h1>Ваш заказ успешно оформлен</h1>
        <p>Номер заказа: {orderId}. Мы скоро свяжемся с вами.</p>
        <Link className="button button--primary" to="/account">Мои заказы</Link>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="section">
        <h1 className="section__title">Корзина</h1>
        <p>Корзина пока пуста. <Link to="/catalog">Перейти в каталог</Link></p>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="section__title">Корзина</h1>
      {items.map(({ product, quantity }) => (
        <article key={product.id} className="cart-item">
          <h3>{product.title}</h3>
          <p>{formatPrice(product.price * quantity)}</p>
          <div className="cart-item__actions">
            <button type="button" className="button button--secondary" onClick={() => changeQuantity(product.id, -1)}>−</button>
            <span>{quantity}</span>
            <button type="button" className="button button--secondary" onClick={() => changeQuantity(product.id, 1)}>+</button>
            <button type="button" className="button button--secondary" onClick={() => changeQuantity(product.id, -quantity)}>Удалить</button>
          </div>
        </article>
      ))}
      <div className="controls">
        <label>Промокод
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="STUDENT10" />
        </label>
        <button type="button" className="button button--secondary" onClick={applyPromo}>Применить</button>
      </div>
      <p aria-live="polite">{message}</p>
      <p className="total">Итого: {formatPrice(total)}{total < sum && ` (без скидки ${formatPrice(sum)})`}</p>
      <button type="button" className="button button--primary" onClick={() => setOrderId(placeOrder(total, items.reduce((n, item) => n + item.quantity, 0)))}>Оформить заказ</button>
    </section>
  );
}

export default function CartPage() {
  return (
    <>
      <CartContent />
      <Cards title="Доставка" items={[
        ['Курьер', 'По Москве за 1–2 дня.'],
        ['Пункт выдачи', 'Заберите заказ в удобное время.'],
        ['Регионы', 'Отправляем транспортной компанией.']
      ]} />
      <Cards title="Способы оплаты" items={[
        ['Картой', 'При получении заказа.'],
        ['Наличными', 'Курьеру или в пункте выдачи.'],
        ['СБП', 'По QR-коду при получении.']
      ]} />
      <Faq title="Вопросы о заказе" items={[
        ['Как применить промокод?', 'Введите его под списком товаров и нажмите «Применить».'],
        ['Как изменить количество?', 'Кнопками «+» и «−» рядом с товаром.'],
        ['Где увидеть заказ?', 'В личном кабинете после оформления.'],
        ['Можно ли удалить товар?', 'Да, кнопкой «Удалить» рядом с ним.'],
        ['Нужна ли регистрация?', 'Нет, заказ можно оформить без входа.']
      ]} />
    </>
  );
}
