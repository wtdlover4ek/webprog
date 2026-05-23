import React from "react";

class CardList extends React.Component {
  render() {
    if (this.props.cards.length === 0) {
      return <h3>В колоде пока нет карточек</h3>;
    }

    return (
      <table border="1" cellPadding="4" cellSpacing="0" style={{ marginBottom: 20 }}>
        <thead>
          <tr>
            <th>Вопрос</th>
            <th>Ответ</th>
            <th>Выучена</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {this.props.cards.map((card) => (
            <tr key={card.id}>
              <td>{card.front}</td>
              <td>{card.back}</td>
              <td>
                <input
                  type="checkbox"
                  checked={card.learned}
                  onChange={() => this.props.onToggleLearned(card.id)}
                />
              </td>
              <td>
                <button onClick={() => this.props.onEdit(card)}>Редактировать</button>
                <button onClick={() => this.props.onDelete(card.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}

export default CardList;
