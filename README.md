# КР №5. SPA интернет-магазина на React

## Студент
ФИО: Уксов Илья Владимирович
Группа: ЭФБО-09-25

## Выбранный вариант
React + Vite + React Router.

## Описание
SPA-версия интернет-магазина NovaMarket (гаджеты, техника для дома, авто), продолжение КР №1 и КР №4.

## Запуск
```bash
npm install
npm run dev
```
С backend на Go (по желанию, нужен Go 1.22+), в двух терминалах:
```bash
cd server && go run .
npm run dev:go
```

## Маршруты
| Маршрут | Назначение |
|---|---|
| `/` | главная |
| `/catalog` | каталог |
| `/catalog/:productId` | товар |
| `/category/:categoryId` | категория |
| `/favorites` | избранное |
| `/cart` | корзина |
| `/account` | личный кабинет |
| `/about` | о нас |
| `/contacts` | контакты и форма обратной связи |
| `/order` | перенаправление на `/contacts` |
| `*` | 404 |

## Структура
- `src/api` — `getProducts`, `getProductById`, `createOrder`
- `src/components` — Header, Footer, FeedbackForm, ContactList, ProductCard, ProductList, CatalogControls, FormField, LoadState
- `src/pages` — страницы маршрутов
- `src/context` — корзина, избранное, промокод, тема
- `src/hooks` — `useAsync` (загрузка, ошибка, повтор, отмена), `useLocalStorage`
- `src/utils` — фильтрация, сортировка, расчёт корзины, валидация
- `public/products.json` — 9 товаров
- `server/main.go` — два обработчика

## Данные и API-слой
У товара: `id`, `title`, `category`, `price`, `rating`, `isAvailable`, `image`, `description`. По умолчанию данные берутся из `products.json`, а отправка заявки имитируется. В режиме `go` используются `GET /api/products` и `POST /api/orders`; компоненты при этом не меняются.

## Поиск, фильтрация, сортировка
Поиск по названию, фильтр по категории (через маршрут), сортировка по цене и названию. Список вычисляется из состояния при рендере.

## Форма
Форма находится на странице «Контакты». Значки — библиотека `lucide-react`.
Controlled-поля: имя, e-mail, телефон, товар или тема, комментарий, согласие. Ошибки под полями, черновик в `localStorage`, очищается после отправки.

## Самостоятельные доработки и проверка
1. Корзина с суммой, промокодами `STUDENT10`, `MIREA15` и оформлением заказа.
2. Избранное.
3. Сохранение в `localStorage`.
4. Тёмная тема.
5. Пагинация по 6 товаров.
6. Личный кабинет (демо-вход без пароля) с историей заказов.
7. Онлайн-консультант Игорь (автоответы).
8. Кнопка «Наверх».

Backend на Go: `GET /api/products`, `POST /api/orders` (режим `npm run dev:go`). Карта на «Контактах» — OpenStreetMap, нужен интернет.
