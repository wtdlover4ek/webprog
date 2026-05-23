import { memo, useState, useCallback, useMemo } from "react";

function StudyView({
  cards,
  index,
  flipped,
  onNext,
  onPrev,
  onFlip,
  onShuffle,
  onToggleFilter,
  onlyUnlearned,
}) {
  const hasCards = cards.length > 0;
  const card = hasCards ? cards[index] : null;

  return (
    <div className="study-view">
      <h2>Режим изучения</h2>

      <button className="btn" type="button" onClick={onShuffle}>
        Перемешать
      </button>
      <button className="btn" type="button" onClick={onToggleFilter}>
        {onlyUnlearned ? "Показывать все" : "Только невыученные"}
      </button>

      {!hasCards && <p>Нет карточек для изучения</p>}

      {hasCards && card && (
        <>
          <div
            className={
              "study-card " + (flipped ? "answer-side" : "question-side")
            }
            onClick={onFlip}
          >
            {flipped ? card.back : card.front}
          </div>

          <div className="study-controls">
            <button type="button" onClick={onPrev} disabled={index === 0}>
              Назад
            </button>
            <span>
              {index + 1} / {cards.length}
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={index === cards.length - 1}
            >
              Вперёд
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const MemoStudyView = memo(StudyView);

function StudySection({ deck, onShuffle }) {
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const studyCards = useMemo(
    () => (onlyUnlearned ? deck.filter((c) => !c.learned) : deck),
    [deck, onlyUnlearned]
  );

  const safeIndex =
    studyCards.length === 0 ? 0 : Math.min(index, studyCards.length - 1);

  const handleNext = useCallback(() => {
    setIndex((i) => (i < studyCards.length - 1 ? i + 1 : i));
    setFlipped(false);
  }, [studyCards.length]);

  const handlePrev = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : i));
    setFlipped(false);
  }, []);

  const handleFlip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const handleToggleFilter = useCallback(() => {
    setOnlyUnlearned((v) => !v);
    setIndex(0);
    setFlipped(false);
  }, []);

  const handleShuffle = useCallback(() => {
    onShuffle();
    setIndex(0);
    setFlipped(false);
  }, [onShuffle]);

  return (
    <MemoStudyView
      cards={studyCards}
      index={safeIndex}
      flipped={flipped}
      onNext={handleNext}
      onPrev={handlePrev}
      onFlip={handleFlip}
      onShuffle={handleShuffle}
      onToggleFilter={handleToggleFilter}
      onlyUnlearned={onlyUnlearned}
    />
  );
}

export default memo(StudySection);
