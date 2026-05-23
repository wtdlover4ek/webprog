import { memo, useState } from "react";

function CardForm({ onSubmit, editCard }) {
  const [front, setFront] = useState(editCard?.front ?? "");
  const [back, setBack] = useState(editCard?.back ?? "");
  const maxLen = 500;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    if (front.length > maxLen || back.length > maxLen) return;
    onSubmit(front, back);
    if (!editCard) {
      setFront("");
      setBack("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card-form">
      <div className="field">
        <label>Вопрос</label>
        <textarea
          value={front}
          maxLength={maxLen}
          onChange={(e) => setFront(e.target.value)}
          placeholder="Введите вопрос"
        />
        <div className="counter">
          {front.length} / {maxLen}
        </div>
      </div>

      <div className="field">
        <label>Ответ</label>
        <textarea
          value={back}
          maxLength={maxLen}
          onChange={(e) => setBack(e.target.value)}
          placeholder="Введите ответ"
        />
        <div className="counter">
          {back.length} / {maxLen}
        </div>
      </div>

      <button type="submit" className="btn">
        {editCard ? "Сохранить" : "Добавить карточку"}
      </button>
    </form>
  );
}

export default memo(CardForm);
