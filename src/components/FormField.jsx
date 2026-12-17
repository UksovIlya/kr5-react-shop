export default function FormField({ label, error, children }) {
  return (
    <div className="order-form__field">
      <label className="order-form__label">{label} {children}</label>
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}
