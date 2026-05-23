import { memo, useState, useEffect, useCallback } from "react";
import CardForm from "./CardForm";
import CardList from "./CardList";
import StudySection from "./StudyView";

const STORAGE_KEY = "flashcards-decks";

function loadSavedDecks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : {};
}

function loadInitialCurrentDeck() {
  const names = Object.keys(loadSavedDecks());
  return names.length > 0 ? names[0] : null;
}

function decodeBase64(str) {
  return decodeURIComponent(
    atob(str)
      .split("")
      .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
      .join("")
  );
}

const DeckCardsSection = memo(function DeckCardsSection({
  cards,
  editCard,
  onSubmit,
  onDelete,
  onToggleLearned,
  onEdit,
}) {
  return (
    <>
      <CardForm
        key={editCard?.id ?? "new"}
        onSubmit={onSubmit}
        editCard={editCard}
      />
      <CardList
        cards={cards}
        onDelete={onDelete}
        onToggleLearned={onToggleLearned}
        onEdit={onEdit}
      />
    </>
  );
});

function DeckManager() {
  const [decks, setDecks] = useState(loadSavedDecks);
  const [currentDeck, setCurrentDeck] = useState(loadInitialCurrentDeck);
  const [newDeckName, setNewDeckName] = useState("");
  const [editCard, setEditCard] = useState(null);

  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=50&encode=base64")
      .then((res) => res.json())
      .then((data) => {
        const cards = data.results.map((item, idx) => ({
          id: `${Date.now()}_${idx}`,
          front: decodeBase64(item.question),
          back: decodeBase64(item.correct_answer),
          learned: false,
        }));

        setDecks((prev) => {
          if (prev.OpenTDB) return prev;

          const updated = { ...prev, OpenTDB: cards };

          setCurrentDeck((prevDeck) => {
            const userDecks = Object.keys(updated).filter(
              (name) => name !== "OpenTDB"
            );

            if (prevDeck) return prevDeck;
            if (userDecks.length > 0) return userDecks[0];
            return "OpenTDB";
          });

          return updated;
        });
      });
  }, []);

  useEffect(() => {
    const userDecks = Object.fromEntries(
      Object.entries(decks).filter(([name]) => name !== "OpenTDB")
    );

    if (Object.keys(userDecks).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userDecks));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [decks]);

  const handleCreateDeck = useCallback(() => {
    const name = newDeckName.trim();
    if (!name) return;
    if (decks[name]) return;
    if (name.length > 30) return;

    setDecks((prev) => ({ ...prev, [name]: [] }));
    setCurrentDeck(name);
    setNewDeckName("");
    setEditCard(null);
  }, [newDeckName, decks]);

  const handleDeleteDeck = useCallback((name) => {
    setDecks((prev) => {
      const copy = { ...prev };
      delete copy[name];
      const names = Object.keys(copy);
      setCurrentDeck(names[0] || null);
      return copy;
    });

    setEditCard(null);
  }, []);

  const handleSelectDeck = useCallback((name) => {
    setCurrentDeck(name);
    setEditCard(null);
  }, []);

  const handleAddCard = useCallback(
    (front, back) => {
      if (!currentDeck) return;

      setDecks((prev) => {
        const deck = prev[currentDeck] || [];
        if (editCard) {
          return {
            ...prev,
            [currentDeck]: deck.map((c) =>
              c.id === editCard.id ? { ...c, front, back } : c
            ),
          };
        }
        const newCard = {
          id: `${Date.now()}_${Math.random()}`,
          front,
          back,
          learned: false,
        };
        return { ...prev, [currentDeck]: [...deck, newCard] };
      });

      setEditCard(null);
    },
    [currentDeck, editCard]
  );

  const handleDeleteCard = useCallback(
    (id) => {
      if (!currentDeck) return;

      setDecks((prev) => {
        const deck = prev[currentDeck].filter((c) => c.id !== id);
        return { ...prev, [currentDeck]: deck };
      });
      setEditCard((prev) => (prev?.id === id ? null : prev));
    },
    [currentDeck]
  );

  const handleToggleLearned = useCallback(
    (id) => {
      if (!currentDeck) return;

      setDecks((prev) => {
        const deck = prev[currentDeck].map((c) =>
          c.id === id ? { ...c, learned: !c.learned } : c
        );
        return { ...prev, [currentDeck]: deck };
      });
    },
    [currentDeck]
  );

  const handleEditStart = useCallback((card) => {
    setEditCard(card);
  }, []);

  const handleShuffle = useCallback(() => {
    if (!currentDeck) return;

    setDecks((prev) => {
      const shuffled = [...prev[currentDeck]].sort(() => Math.random() - 0.5);
      return { ...prev, [currentDeck]: shuffled };
    });
  }, [currentDeck]);

  const deck = currentDeck ? decks[currentDeck] || [] : [];
  const maxLen = 30;

  return (
    <div className="app-container">
      <h1>Flashcards</h1>

      <h2>Колоды</h2>

      <input
        className="deck-input"
        placeholder="Название новой колоды"
        value={newDeckName}
        maxLength={maxLen}
        onChange={(e) => setNewDeckName(e.target.value)}
      />

      <div
        className={
          "deck-counter " +
          (newDeckName.length >= maxLen ? "limit" : "normal")
        }
      >
        {newDeckName.length} / {maxLen}
      </div>

      <button className="btn" type="button" onClick={handleCreateDeck}>
        Создать
      </button>

      <ul className="deck-list">
        {Object.keys(decks).map((name) => (
          <li key={name} className="deck-item">
            <button
              type="button"
              className={
                "deck-select " + (name === currentDeck ? "active" : "")
              }
              onClick={() => handleSelectDeck(name)}
            >
              {name}
            </button>
            <button
              type="button"
              className="deck-delete"
              onClick={() => handleDeleteDeck(name)}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>

      {!currentDeck && <h3>Выберите или создайте колоду</h3>}

      {currentDeck && (
        <>
          <h2>Текущая колода: {currentDeck}</h2>

          <DeckCardsSection
            cards={deck}
            editCard={editCard}
            onSubmit={handleAddCard}
            onDelete={handleDeleteCard}
            onToggleLearned={handleToggleLearned}
            onEdit={handleEditStart}
          />

          <StudySection deck={deck} onShuffle={handleShuffle} />
        </>
      )}
    </div>
  );
}

export default DeckManager;
