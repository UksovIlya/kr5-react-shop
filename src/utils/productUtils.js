export const categories = { gadgets: 'Гаджеты', home: 'Для дома', auto: 'Авто' };
export const promoCodes = { STUDENT10: 10, MIREA15: 15 };

export const formatPrice = (price) => `${price.toLocaleString('ru-RU')} ₽`;

export function getPreparedProducts(products, search, category, sort) {
  const query = search.trim().toLowerCase();
  const result = products.filter(
    (p) => p.title.toLowerCase().includes(query) && (category === 'all' || p.category === category)
  );
  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    title: (a, b) => a.title.localeCompare(b.title, 'ru')
  };
  return sorters[sort] ? [...result].sort(sorters[sort]) : result;
}

export function getCartDetails(cart, products, promo) {
  const items = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((item) => item.product);
  const sum = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const total = Math.round((sum * (100 - (promoCodes[promo] || 0))) / 100);
  return { items, sum, total };
}
