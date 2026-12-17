const API_URL = import.meta.env.VITE_API_URL;

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
  return response.json();
}

export function getProducts(signal) {
  const url = API_URL ? `${API_URL}/products` : `${import.meta.env.BASE_URL}products.json`;
  return request(url, { signal });
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((product) => product.id === Number(productId)) ?? null;
}

export async function createOrder(order) {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { id: Date.now() % 100000 };
  }
  return request(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  });
}
