import { Link } from 'react-router-dom';
import { categories } from '../utils/productUtils.js';

const steps = [
  ['1. Выберите товар', 'Найдите нужную вещь в каталоге через поиск и фильтры.'],
  ['2. Добавьте в корзину', 'Проверьте количество и введите промокод.'],
  ['3. Оформите заказ', 'Нажмите одну кнопку — номер заказа появится на экране.'],
  ['4. Получите покупку', 'Доставим по Москве или отправим в ваш город.']
];
const service = [
  ['Доставка', 'По Москве за 1–2 дня, по России транспортной компанией.'],
  ['Оплата', 'Картой или наличными при получении.'],
  ['Возврат', 'Вернуть товар можно по правилам защиты прав потребителей.']
];
const questions = [
  ['Как узнать статус заказа?', 'История заказов хранится в личном кабинете.'],
  ['Есть ли гарантия?', 'На технику действует гарантия производителя.'],
  ['Где ввести промокод?', 'На странице корзины.'],
  ['Как связаться с вами?', 'Напишите консультанту Игорю или заполните форму в контактах.']
];

function Cards({ title, items }) {
  return (
    <section className="section">
      <h2 className="section__title">{title}</h2>
      <div className="about-grid">
        {items.map(([name, text]) => <article key={name} className="info-card"><h3>{name}</h3><p>{text}</p></article>)}
      </div>
    </section>
  );
}

export default function MoreBlocks() {
  return (
    <>
      <section className="section">
        <h2 className="section__title">Категории</h2>
        <div className="about-grid">
          {Object.entries(categories).map(([id, title]) => <Link key={id} className="button button--secondary" to={`/category/${id}`}>{title}</Link>)}
        </div>
      </section>
      <Cards title="Как сделать заказ" items={steps} />
      <Cards title="Сервис" items={service} />
      <section className="section">
        <h2 className="section__title">Частые вопросы</h2>
        {questions.map(([question, answer]) => (
          <details key={question} className="faq"><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
    </>
  );
}
