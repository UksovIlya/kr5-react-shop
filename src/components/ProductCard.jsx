import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { categories, formatPrice } from '../utils/productUtils.js';

export default function ProductCard({ product }) {
  const { changeQuantity, favorites, toggleFavorite } = useShop();
  const isFavorite = favorites.includes(product.id);

  return (
    <article className="product-card">
      <img className="product-card__image" src={`${import.meta.env.BASE_URL}${product.image}`} alt={product.title} loading="lazy" />
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p>{categories[product.category]} · рейтинг {product.rating}</p>
      <p className="product-card__price">{formatPrice(product.price)}</p>
      <button type="button" className="button button--primary" disabled={!product.isAvailable} onClick={() => changeQuantity(product.id, 1)}>
        {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
      </button>
      <Link className="button button--secondary" to={`/catalog/${product.id}`}>Подробнее</Link>
      <button type="button" className="button button--secondary" aria-pressed={isFavorite} onClick={() => toggleFavorite(product.id)}>
        {isFavorite ? '★ В избранном' : '☆ В избранное'}
      </button>
    </article>
  );
}
