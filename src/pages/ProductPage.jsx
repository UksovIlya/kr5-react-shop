import { Cards, Faq } from '../components/Blocks.jsx';
import { Link, useParams } from 'react-router-dom';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { getProductById, getProducts } from '../api/productsApi.js';
import useAsync from '../hooks/useAsync.js';

function Related() {
  const { productId } = useParams();
  const { data } = useAsync(getProducts, 'related');
  const current = data?.find((product) => product.id === Number(productId));
  if (!data) return null;
  const list = current
    ? data.filter((product) => product.category === current.category && product.id !== current.id)
    : data.slice(0, 3);

  return (
    <section className="section">
      <h2 className="section__title">Посмотрите также</h2>
      <ProductList products={list} />
    </section>
  );
}

function ProductContent() {
  const { productId } = useParams();
  const { data: product, isLoading, error, reload } = useAsync((signal) => getProductById(productId, signal), productId);

  if (isLoading || error) return <LoadState isLoading={isLoading} error={error} onRetry={reload} />;

  return (
    <section className="section" id="product-detail">
      <p><Link to="/catalog">← Назад в каталог</Link></p>
      {product ? (
        <>
          <ProductCard product={product} />
          <p>Наличие: {product.isAvailable ? 'есть на складе' : 'нет в наличии'}</p>
          <Link className="button button--primary" to={`/contacts?product=${product.id}`}>Написать о товаре</Link>
        </>
      ) : <h1>Товар не найден</h1>}
    </section>
  );
}

export default function ProductPage() {
  return (
    <>
      <ProductContent />
      <Related />
      <Faq title="Гарантия и возврат" items={[
        ['Какой срок гарантии?', 'Срок указан производителем товара.'],
        ['Можно ли вернуть товар?', 'Да, по правилам защиты прав потребителей.'],
        ['Что взять с собой?', 'Товар в упаковке и номер заказа.']
      ]} />
      <Cards title="Что проверить при получении" items={[
        ['Комплектация', 'Все аксессуары на месте.'],
        ['Внешний вид', 'Нет царапин и сколов.'],
        ['Работа', 'Устройство включается.']
      ]} />
    </>
  );
}
