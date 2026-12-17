export function validateOrder(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^(\+7|8)\d{10}$/.test(form.phone.replace(/[\s()-]/g, ''))) errors.phone = 'Введите телефон в формате +7 (900) 000-00-00.';
  if (!form.product) errors.product = 'Выберите товар или тему.';
  if (!form.agreement) errors.agreement = 'Нужно согласие на обработку данных.';
  return errors;
}
