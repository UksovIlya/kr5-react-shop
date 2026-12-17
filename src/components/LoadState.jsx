export default function LoadState({ isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <div className="products-grid" aria-label="Загрузка">
        {[1, 2, 3].map((n) => <div key={n} className="skeleton" />)}
      </div>
    );
  }
  return (
    <div role="alert">
      <p>Не удалось загрузить товары. {error}</p>
      <button type="button" className="button button--primary" onClick={onRetry}>Повторить</button>
    </div>
  );
}
