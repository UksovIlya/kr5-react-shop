import { Cards } from '../components/Blocks.jsx';
import { Headphones, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const advantages = [
  [Truck, 'Доставка', 'Привозим заказы по Москве и отправляем в другие города.'],
  [ShieldCheck, 'Гарантия', 'На технику действует гарантия производителя.'],
  [Headphones, 'Поддержка', 'Помогаем выбрать товар и отвечаем на вопросы.']
];

function AboutContent() {
  return (
    <section className="section">
      <h1 className="section__title">О нас</h1>
      <p>NovaMarket — интернет-магазин гаджетов, техники для дома и товаров для авто. Мы собираем в одном каталоге полезные вещи на каждый день.</p>
      <div className="about-grid">
        {advantages.map(([Icon, title, text]) => (
          <article key={title} className="info-card">
            <Icon size={28} />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <AboutContent />
      <Cards title="История магазина" items={[
        ['Идея', 'Собрать полезную технику в одном каталоге.'],
        ['Запуск', 'Открыли первые разделы: гаджеты и дом.'],
        ['Развитие', 'Добавили товары для автомобиля.'],
        ['Сегодня', 'Развиваем личный кабинет и поддержку.']
      ]} />
      <Cards title="Наши принципы" items={[
        ['Честные цены', 'Скидка сразу видна в корзине.'],
        ['Простота', 'Нужный товар находится за пару нажатий.'],
        ['Забота', 'Отвечаем на вопросы покупателей.']
      ]} />
    </>
  );
}
