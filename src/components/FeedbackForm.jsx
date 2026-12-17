import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FormField from './FormField.jsx';
import { createOrder, getProducts } from '../api/productsApi.js';
import useAsync from '../hooks/useAsync.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { validateOrder } from '../utils/formValidation.js';

const emptyForm = { name: '', email: '', phone: '', product: '', comment: '', agreement: false };

export default function FeedbackForm() {
  const [params] = useSearchParams();
  const { data } = useAsync(getProducts, 'order');
  const [draft, setDraft] = useLocalStorage('orderDraft', emptyForm);
  const [form, setForm] = useState({ ...draft, product: params.get('product') || draft.product });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ sending: false, message: '' });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const next = { ...form, [name]: type === 'checkbox' ? checked : value };
    setForm(next);
    setDraft(next);
    setStatus({ sending: false, message: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateOrder(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ sending: true, message: 'Отправляем…' });
    try {
      const order = await createOrder(form);
      setForm(emptyForm);
      setDraft(emptyForm);
      setStatus({ sending: false, message: `Обращение №${order.id} подготовлено.` });
    } catch (error) {
      setStatus({ sending: false, message: `Не удалось отправить. ${error.message}` });
    }
  }

  const input = (name, type = 'text') => (
    <input className="order-form__input" name={name} type={type} value={form[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} />
  );

  return (
    <div>
      <h2 className="section__title">Обратная связь</h2>
      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField label="Имя" error={errors.name}>{input('name')}</FormField>
        <FormField label="E-mail" error={errors.email}>{input('email', 'email')}</FormField>
        <FormField label="Телефон" error={errors.phone}>{input('phone', 'tel')}</FormField>
        <FormField label="Тема обращения" error={errors.product}>
          <select className="order-form__select" name="product" value={form.product} onChange={handleChange}>
            <option value="">Выберите</option>
            <option value="consultation">Вопрос или консультация</option>
            {data?.map((product) => <option key={product.id} value={String(product.id)}>{product.title}</option>)}
          </select>
        </FormField>
        <FormField label={`Комментарий (${form.comment.length} / 300)`}>
          <textarea className="order-form__textarea" name="comment" rows="4" maxLength="300" value={form.comment} onChange={handleChange} />
        </FormField>
        <FormField error={errors.agreement}>
          <span><input type="checkbox" name="agreement" checked={form.agreement} onChange={handleChange} /> Я согласен на обработку данных</span>
        </FormField>
        <button type="submit" className="button button--primary" disabled={status.sending}>Отправить</button>
      </form>
      <p aria-live="polite">{status.message}</p>
    </div>
  );
}
