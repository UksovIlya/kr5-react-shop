import { Cards } from '../components/Blocks.jsx';
import ContactList from '../components/ContactList.jsx';
import FeedbackForm from '../components/FeedbackForm.jsx';
import Socials from '../components/Socials.jsx';

function ContactsContent() {
  return (
    <section className="section contacts-page">
      <h1 className="section__title">Контакты</h1>
      <div className="contacts-grid">
        <div className="info-card">
          <h2>Свяжитесь с нами</h2>
          <ContactList />
          <Socials />
        </div>
        <iframe
          className="map"
          title="NovaMarket на карте"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=37.595%2C55.752%2C37.625%2C55.768&layer=mapnik&marker=55.760%2C37.610"
        />
      </div>
      <div className="contacts-form"><FeedbackForm /></div>
    </section>
  );
}

export default function ContactsPage() {
  return (
    <>
      <ContactsContent />
      <Cards title="Как добраться" items={[
        ['На метро', '5 минут пешком от станции в центре Москвы.'],
        ['На машине', 'Рядом есть платная парковка.'],
        ['Пункт выдачи', 'Вход с улицы, первый этаж.']
      ]} />
      <Cards title="По каким вопросам писать" items={[
        ['Заказы', 'Статус, доставка и оплата.'],
        ['Гарантия', 'Ремонт и обмен техники.'],
        ['Сотрудничество', 'Предложения поставщиков и партнёров.']
      ]} />
    </>
  );
}
