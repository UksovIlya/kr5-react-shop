import { Link } from 'react-router-dom';

export function Cards({ title, items }) {
  return (
    <section className="section">
      <h2 className="section__title">{title}</h2>
      <div className="about-grid">
        {items.map(([name, text, to]) => (
          <article key={name} className="info-card">
            <h3>{name}</h3>
            <p>{text}</p>
            {to && <Link to={to}>Перейти →</Link>}
          </article>
        ))}
      </div>
    </section>
  );
}

export function Faq({ title, items }) {
  return (
    <section className="section">
      <h2 className="section__title">{title}</h2>
      {items.map(([question, answer]) => (
        <details key={question} className="faq"><summary>{question}</summary><p>{answer}</p></details>
      ))}
    </section>
  );
}
