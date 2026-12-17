import { categories } from '../utils/productUtils.js';

export default function CatalogControls({ search, category, sort, onSearch, onCategory, onSort }) {
  return (
    <div className="controls">
      <label>Поиск
        <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Название товара" />
      </label>
      <label>Категория
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="all">Все</option>
          {Object.entries(categories).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
        </select>
      </label>
      <label>Сортировка
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title">По названию</option>
        </select>
      </label>
    </div>
  );
}
