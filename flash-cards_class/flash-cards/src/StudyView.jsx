import React from "react";

class StudyView extends React.Component {
  render() {
    const { cards, index, flipped } = this.props;

    if (cards.length === 0) {
      return <h3>Нет карточек для изучения</h3>;
    }

    const card = cards[index];

    return (
      <div>
        <h2>Режим изучения</h2>

        <button onClick={this.props.onToggleFilter}>
          {this.props.onlyUnlearned ? "Показывать все" : "Только невыученные"}
        </button>

        <button onClick={this.props.onShuffle}>Перемешать</button>

<div className={`study-card ${flipped ? "answer-side" : "question-side"}`}>
  {flipped ? card.back : card.front}
</div>


        <button onClick={this.props.onPrev} disabled={index === 0}>
          Назад
        </button>

        <button onClick={this.props.onFlip}>Перевернуть</button>

        <button onClick={this.props.onNext} disabled={index === cards.length - 1}>
          Вперёд
        </button>

        <p>
          {index + 1} / {cards.length}
        </p>
      </div>
    );
  }
}

export default StudyView;
