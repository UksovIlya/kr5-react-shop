import { createContext, useContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [promo, setPromo] = useLocalStorage('promo', '');
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  const [user, setUser] = useLocalStorage('user', null);
  const [orders, setOrders] = useLocalStorage('orders', []);

  function placeOrder(total, count) {
    const id = Date.now() % 100000;
    setOrders((list) => [{ id, total, count, date: new Date().toLocaleDateString('ru-RU') }, ...list]);
    setCart([]);
    return id;
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function changeQuantity(id, delta) {
    setCart((items) => {
      const exists = items.some((item) => item.id === id);
      const next = exists
        ? items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        : [...items, { id, quantity: delta }];
      return next.filter((item) => item.quantity > 0);
    });
  }

  function toggleFavorite(id) {
    setFavorites((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  }

  const value = {
    user, setUser, orders, placeOrder,
    cart, changeQuantity, clearCart: () => setCart([]),
    favorites, toggleFavorite,
    promo, setPromo,
    theme, toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark')
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export const useShop = () => useContext(ShopContext);
