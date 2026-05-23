import { memo } from "react";

function CardItem({ card, onDelete, onToggleLearned, onEdit }) {
  return (
    <li className="card-item">
      <div className="card-text">
        <div className="card-front">{card.front}</div>
        <div className="card-back">{card.back}</div>
      </div>
      <div className="card-actions">
        <button type="button" onClick={() => onToggleLearned(card.id)}>
          {card.learned ? "Не выучена" : "Выучена"}
        </button>
        <button type="button" onClick={() => onEdit(card)}>
          Редактировать
        </button>
        <button type="button" onClick={() => onDelete(card.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}

export default memo(CardItem);
