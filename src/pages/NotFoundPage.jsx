import { Cards } from '../components/Blocks.jsx';
import { Link } from 'react-router-dom';

function NotFoundContent() {
  return (
    <section className="section">
      <h1>404. Страница не найдена</h1>
      <Link className="button button--primary" to="/">На главную</Link>
    </section>
  );
}

export default function NotFoundPage() {
  return (
    <>
      <NotFoundContent />
      <Cards title="Куда перейти" items={[
        ['Главная', 'Акции и популярные товары.', '/'],
        ['Каталог', 'Все товары магазина.', '/catalog'],
        ['О нас', 'История и принципы.', '/about'],
        ['Контакты', 'Адрес, карта и форма.', '/contacts']
      ]} />
      <Cards title="Почему так вышло" items={[
        ['Опечатка', 'Проверьте адрес в строке браузера.'],
        ['Старая ссылка', 'Страницу могли переименовать.'],
        ['Товар убран', 'Поищите похожий в каталоге.']
      ]} />
    </>
  );
}
