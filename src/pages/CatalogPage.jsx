import { Cards } from '../components/Blocks.jsx';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';
import { getProducts } from '../api/productsApi.js';
import useAsync from '../hooks/useAsync.js';
import { getPreparedProducts } from '../utils/productUtils.js';

const PAGE_SIZE = 6;

function CatalogContent() {
  const { categoryId = 'all' } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error, reload } = useAsync(getProducts, 'catalog');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);

  if (!data) return <LoadState isLoading={isLoading} error={error} onRetry={reload} />;

  const visible = getPreparedProducts(data, search, categoryId, sort);
  const pages = Math.ceil(visible.length / PAGE_SIZE);
  const currentPage = Math.min(page, pages || 1);

  const changeCategory = (id) => {
    setPage(1);
    navigate(id === 'all' ? '/catalog' : `/category/${id}`);
  };
  const reset = () => {
    setSearch('');
    setSort('default');
    changeCategory('all');
  };

  return (
    <section className="section">
      <h1 className="section__title">Каталог товаров</h1>
      <CatalogControls
        search={search} category={categoryId} sort={sort}
        onSearch={(value) => { setSearch(value); setPage(1); }}
        onCategory={changeCategory} onSort={setSort}
      />
      <p aria-live="polite">Найдено товаров: {visible.length}</p>
      {visible.length === 0 ? (
        <div>
          <p>По вашему запросу ничего не найдено.</p>
          <button type="button" className="button button--primary" onClick={reset}>Сбросить фильтры</button>
        </div>
      ) : (
        <ProductList products={visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)} />
      )}
      {pages > 1 && (
        <div className="pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" className={`button ${n === currentPage ? 'button--primary' : 'button--secondary'}`} onClick={() => setPage(n)}>{n}</button>
          ))}
        </div>
      )}
    </section>
  );
}

export default function CatalogPage() {
  return (
    <>
      <CatalogContent />
      <Cards title="Как выбрать" items={[
        ['Гаджеты', 'Проверьте совместимость с телефоном и время автономной работы.', '/category/gadgets'],
        ['Для дома', 'Учитывайте площадь комнаты и место для техники.', '/category/home'],
        ['Для авто', 'Уточните крепление и питание от бортовой сети.', '/category/auto']
      ]} />
    </>
  );
}
