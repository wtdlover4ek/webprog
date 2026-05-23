import React from "react";
import CardForm from "./CardForm";
import CardList from "./CardList";
import StudyView from "./StudyView";

class DeckManager extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      decks: JSON.parse(localStorage.getItem("flashcards-decks") || "{}"),
      currentDeck: null,
      newDeckName: "",
      editCard: null,
      studyOnlyUnlearned: false,
      studyIndex: 0,
      studyFlipped: false,
    };
  }

  componentDidMount() {
    this.saveInterval = setInterval(() => {
      localStorage.setItem("flashcards-decks", JSON.stringify(this.state.decks));
    }, 5000);
  }

  componentWillUnmount() {
    clearInterval(this.saveInterval);
  }

  createDeck = () => {
    const name = this.state.newDeckName.trim();
    if (!name) return;
    if (this.state.decks[name]) return;
    if (name.length > 30) return;

    this.setState({
      decks: {
        ...this.state.decks,
        [name]: [],
      },
      currentDeck: name,
      newDeckName: "",
    });
  };

  deleteDeck = (name) => {
    const decks = { ...this.state.decks };
    delete decks[name];

    this.setState({
      decks,
      currentDeck: Object.keys(decks)[0] || null,
      editCard: null,
      studyIndex: 0,
      studyFlipped: false,
    });
  };

  selectDeck = (name) => {
    this.setState({
      currentDeck: name,
      editCard: null,
      studyIndex: 0,
      studyFlipped: false,
    });
  };

  getCurrentDeck() {
    if (!this.state.currentDeck) return [];
    return this.state.decks[this.state.currentDeck] || [];
  }

  addCard = (front, back) => {
    if (!this.state.currentDeck) return;

    const deck = this.getCurrentDeck();
    const newCard = {
      id: Date.now(),
      front,
      back,
      learned: false,
    };

    this.setState({
      decks: {
        ...this.state.decks,
        [this.state.currentDeck]: [...deck, newCard],
      },
      editCard: null,
    });
  };

  deleteCard = (id) => {
    if (!this.state.currentDeck) return;

    const deck = this.getCurrentDeck().filter((c) => c.id !== id);

    this.setState({
      decks: {
        ...this.state.decks,
        [this.state.currentDeck]: deck,
      },
    });
  };

  toggleLearned = (id) => {
    if (!this.state.currentDeck) return;

    const deck = this.getCurrentDeck().map((c) =>
      c.id === id ? { ...c, learned: !c.learned } : c
    );

    this.setState({
      decks: {
        ...this.state.decks,
        [this.state.currentDeck]: deck,
      },
    });
  };

  editCardStart = (card) => {
    const deck = this.getCurrentDeck().filter((c) => c.id !== card.id);

    this.setState({
      decks: {
        ...this.state.decks,
        [this.state.currentDeck]: deck,
      },
      editCard: card,
    });
  };

  getStudyCards() {
    const deck = this.getCurrentDeck();
    return this.state.studyOnlyUnlearned ? deck.filter((c) => !c.learned) : deck;
  }

  nextCard = () => {
    const cards = this.getStudyCards();
    if (this.state.studyIndex < cards.length - 1) {
      this.setState({
        studyIndex: this.state.studyIndex + 1,
        studyFlipped: false,
      });
    }
  };

  prevCard = () => {
    if (this.state.studyIndex > 0) {
      this.setState({
        studyIndex: this.state.studyIndex - 1,
        studyFlipped: false,
      });
    }
  };

  flipCard = () => {
    this.setState({ studyFlipped: !this.state.studyFlipped });
  };

  shuffleDeck = () => {
    if (!this.state.currentDeck) return;

    const deck = [...this.getCurrentDeck()].sort(() => Math.random() - 0.5);

    this.setState({
      decks: {
        ...this.state.decks,
        [this.state.currentDeck]: deck,
      },
      studyIndex: 0,
      studyFlipped: false,
    });
  };

  render() {
    const deck = this.getCurrentDeck();
    const studyCards = this.getStudyCards();
    const maxLen = 30;

    return (
      <div style={{ padding: 20, fontFamily: "sans-serif" }}>
        <h1>Flashcards</h1>

        <h2>Колоды</h2>

        <input
          placeholder="Название новой колоды"
          value={this.state.newDeckName}
          maxLength={maxLen}
          onChange={(e) => this.setState({ newDeckName: e.target.value })}
          style={{ width: "100%", maxWidth: 400 }}
        />

        <div
          style={{
            fontSize: 12,
            textAlign: "right",
            maxWidth: 400,
            color:
              this.state.newDeckName.length >= maxLen ? "red" : "gray",
          }}
        >
          {this.state.newDeckName.length} / {maxLen}
        </div>

        <button onClick={this.createDeck}>Создать</button>

        <ul>
          {Object.keys(this.state.decks).map((name) => (
            <li key={name}>
              <button onClick={() => this.selectDeck(name)}>
                {name === this.state.currentDeck ? <b>{name}</b> : name}
              </button>
              <button onClick={() => this.deleteDeck(name)}>Удалить</button>
            </li>
          ))}
        </ul>

        {!this.state.currentDeck && <h3>Выберите или создайте колоду</h3>}

        {this.state.currentDeck && (
          <>
            <h2>Текущая колода: {this.state.currentDeck}</h2>

            <CardForm
              onSubmit={this.addCard}
              editCard={this.state.editCard}
            />

            <CardList
              cards={deck}
              onDelete={this.deleteCard}
              onToggleLearned={this.toggleLearned}
              onEdit={this.editCardStart}
            />

            <StudyView
              cards={studyCards}
              index={this.state.studyIndex}
              flipped={this.state.studyFlipped}
              onNext={this.nextCard}
              onPrev={this.prevCard}
              onFlip={this.flipCard}
              onShuffle={this.shuffleDeck}
              onToggleFilter={() =>
                this.setState({
                  studyOnlyUnlearned: !this.state.studyOnlyUnlearned,
                  studyIndex: 0,
                  studyFlipped: false,
                })
              }
              onlyUnlearned={this.state.studyOnlyUnlearned}
            />
          </>
        )}
      </div>
    );
  }
}

export default DeckManager;

