import { memo, useMemo } from "react";
import CardItem from "./CardItem";

function CardList({ cards, onDelete, onToggleLearned, onEdit }) {
  const items = useMemo(
    () =>
      cards.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          onDelete={onDelete}
          onToggleLearned={onToggleLearned}
          onEdit={onEdit}
        />
      )),
    [cards, onDelete, onToggleLearned, onEdit]
  );

  return (
    <div>
      <h2>Карточки ({cards.length})</h2>
      <ul className="card-list">{items}</ul>
    </div>
  );
}

export default memo(CardList);
