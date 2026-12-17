import { Cards } from '../components/Blocks.jsx';
import { Link } from 'react-router-dom';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import useAsync from '../hooks/useAsync.js';
import { categories } from '../utils/productUtils.js';

function HomeContent() {
  const { data, isLoading, error, reload } = useAsync(getProducts, 'home');

  return (
    <>
      <section className="hero">
        <h1>NovaMarket</h1>
        <p>Гаджеты, техника для дома и товары для авто.</p>
        <div className="pagination">
          {Object.entries(categories).map(([id, title]) => <Link key={id} className="button button--primary" to={`/category/${id}`}>{title}</Link>)}
        </div>
      </section>
      <section className="section">
        <h2 className="section__title">Популярные товары</h2>
        {data ? <ProductList products={data.slice(0, 3)} /> : <LoadState isLoading={isLoading} error={error} onRetry={reload} />}
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeContent />
      <Cards title="Акции недели" items={[
        ['STUDENT10', 'Скидка 10% по промокоду в корзине.', '/cart'],
        ['MIREA15', 'Скидка 15% по промокоду в корзине.', '/cart'],
        ['Новинки', 'iPhone 18 Pro уже в каталоге.', '/catalog/1']
      ]} />
      <Cards title="Почему NovaMarket" items={[
        ['Всё в одном месте', 'Гаджеты, дом и авто в одном каталоге.'],
        ['Быстрый заказ', 'Оформление заказа одной кнопкой.'],
        ['Живая поддержка', 'Консультант Игорь поможет с выбором.']
      ]} />
    </>
  );
}
