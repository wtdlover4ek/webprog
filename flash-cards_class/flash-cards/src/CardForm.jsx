import React from "react";

class CardForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      front: props.editCard ? props.editCard.front : "",
      back: props.editCard ? props.editCard.back : "",
    };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.editCard !== this.props.editCard) {
      this.setState({
        front: this.props.editCard ? this.props.editCard.front : "",
        back: this.props.editCard ? this.props.editCard.back : "",
      });
    }
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { front, back } = this.state;

    if (!front.trim() || !back.trim()) return;
    if (front.length > 500 || back.length > 500) return;

    this.props.onSubmit(front, back);

    this.setState({ front: "", back: "" });
  };

  render() {
    const maxLen = 500;
    const { front, back } = this.state;

    return (
      <form onSubmit={this.handleSubmit} style={{ marginTop: 20 }}>
        <div style={{ marginBottom: 10 }}>
          <label>Вопрос:</label>
          <br />
          <textarea
            value={front}
            maxLength={maxLen}
            onChange={(e) => this.setState({ front: e.target.value })}
            placeholder="Введите вопрос"
            style={{ width: "100%", minHeight: 80 }}
          />
          <div
            style={{
              fontSize: 12,
              textAlign: "right",
              color: front.length >= maxLen ? "red" : "gray",
            }}
          >
            {front.length} / {maxLen}
          </div>
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Ответ:</label>
          <br />
          <textarea
            value={back}
            maxLength={maxLen}
            onChange={(e) => this.setState({ back: e.target.value })}
            placeholder="Введите ответ"
            style={{ width: "100%", minHeight: 80 }}
          />
          <div
            style={{
              fontSize: 12,
              textAlign: "right",
              color: back.length >= maxLen ? "red" : "gray",
            }}
          >
            {back.length} / {maxLen}
          </div>
        </div>

        <button type="submit">
          {this.props.editCard ? "Сохранить" : "Добавить карточку"}
        </button>
      </form>
    );
  }
}

export default CardForm;
