import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

function getAnswer(text) {
  const query = text.toLowerCase();
  if (query.includes('достав')) return 'Доставляем по Москве за 1–2 дня, в другие города — транспортной компанией.';
  if (query.includes('гарант')) return 'На технику действует гарантия производителя.';
  return 'Спасибо за вопрос! Уточню и вернусь с ответом.';
}

export default function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([
    { from: 'igor', text: 'Здравствуйте! Меня зовут Игорь, я консультант NovaMarket. Чем помочь?' }
  ]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    setMessages((list) => [...list, { from: 'me', text }, { from: 'igor', text: getAnswer(text) }]);
    setText('');
  }

  return (
    <>
      {isOpen && (
        <div className="chat" role="dialog" aria-label="Служба поддержки">
          <div className="chat__header"><strong>Консультант Игорь</strong><small>Служба поддержки</small></div>
          <div className="chat__messages" aria-live="polite">
            {messages.map((message, index) => <p key={index} className={`chat__message chat__message--${message.from}`}>{message.text}</p>)}
          </div>
          <form className="chat__form" onSubmit={handleSubmit}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ваш вопрос" aria-label="Ваш вопрос" />
            <button type="submit" className="fab" aria-label="Отправить"><Send size={18} /></button>
          </form>
        </div>
      )}
      <button type="button" className="fab fab--chat" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Закрыть чат' : 'Открыть чат с Игорем'}>
        {isOpen ? <X /> : <MessageCircle />}
      </button>
    </>
  );
}
