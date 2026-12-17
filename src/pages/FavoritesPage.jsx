import { Cards, Faq } from '../components/Blocks.jsx';
import { Link } from 'react-router-dom';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import { useShop } from '../context/ShopContext.jsx';
import useAsync from '../hooks/useAsync.js';

function FavoritesContent() {
  const { favorites } = useShop();
  const { data, isLoading, error, reload } = useAsync(getProducts, 'favorites');

  if (!data) return <LoadState isLoading={isLoading} error={error} onRetry={reload} />;
  const list = data.filter((product) => favorites.includes(product.id));

  return (
    <section className="section">
      <h1 className="section__title">Избранное</h1>
      {list.length ? <ProductList products={list} /> : <p>Пока пусто. <Link to="/catalog">Перейти в каталог</Link></p>}
    </section>
  );
}

export default function FavoritesPage() {
  return (
    <>
      <FavoritesContent />
      <Cards title="Идеи подарков" items={[
        ['Меломану', 'Наушники SoundPeak Air.', '/catalog/4'],
        ['Для уюта', 'Кофемашина Barista Home.', '/catalog/6'],
        ['Водителю', 'Видеорегистратор RoadEye.', '/catalog/8'],
        ['Спортсмену', 'Смарт-часы Pulse 3.', '/catalog/5']
      ]} />
      <Faq title="Об избранном" items={[
        ['Как добавить товар?', 'Нажмите звёздочку на карточке товара.'],
        ['Сохранится ли список?', 'Да, он хранится в этом браузере.'],
        ['Как убрать товар?', 'Нажмите звёздочку ещё раз.']
      ]} />
      <Cards title="Загляните в разделы" items={[
        ['Гаджеты', 'Смартфон, наушники и часы.', '/category/gadgets'],
        ['Для дома', 'Уборка, кофе и чистый воздух.', '/category/home'],
        ['Авто', 'Всё для поездок.', '/category/auto']
      ]} />
    </>
  );
}
