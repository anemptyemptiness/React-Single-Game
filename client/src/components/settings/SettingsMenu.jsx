import "../../styles/Settings.css";
import { useState } from "react";
import { SettingsHeader } from "./SettingsHeader";
import { SettingsBody } from "./SettingsBody";
import { SettingsFooter } from "./SettingsFooter";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter";
import { cardNames } from "../../data/cardNames";

export function SettingsMenu({
  origButtons,
  setOrigButtons,
  setIsMenuOpen,
  setSettingsVersion,
}) {
  const [potentialUpdatedButtons, setPotentialUpdatedButtons] =
    useState(origButtons);
  const [hasMenuError, setHasMenuError] = useState(false);

  if (JSON.stringify(potentialUpdatedButtons) !== JSON.stringify(origButtons)) {
    setHasMenuError(true);
  }

  let cardsLength = potentialUpdatedButtons.length;
  potentialUpdatedButtons.map((button) => {
    if (!button.visible) cardsLength -= 1;
  });

  const handleReset = () => {
    setPotentialUpdatedButtons(origButtons);
    setSettingsVersion((prev) => prev + 1);
  };

  const handleApply = () => {
    const handleError = (message) => {
      ToastFailTopCenter(message);
      handleReset();
    };

    if (cardsLength < 3) {
      handleError("Карт должно быть не меньше 3");
      return;
    }
    if ((cardsLength & 1) !== 1) {
      handleError("Итоговое количество элементов должно быть нечётным");
      return;
    }

    setOrigButtons(potentialUpdatedButtons.filter((button) => button.visible));
    setIsMenuOpen(false);
    setSettingsVersion((prev) => prev + 1);
  };

  const handleAddNew = () => {
    const nextCard = cardNames.find(
      (card) =>
        !potentialUpdatedButtons.some((button) => button.id === card.id),
    );

    if (!nextCard) {
      ToastFailTopCenter("Добавлено максимальное количество карт");
      return;
    }

    setPotentialUpdatedButtons([...potentialUpdatedButtons, nextCard]);
    setSettingsVersion((prev) => prev + 1);
  };

  return (
    <>
      <div
        className="settings-menu fixed top-1/2 left-1/2 flex h-125 max-h-3/6 max-w-3/6 -translate-x-1/2 -translate-y-1/2 flex-col p-4"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <SettingsHeader
          setIsMenuOpen={setIsMenuOpen}
          cardsLength={cardsLength}
        />
        <SettingsBody
          potentialUpdatedButtons={potentialUpdatedButtons}
          setPotentialUpdatedButtons={setPotentialUpdatedButtons}
          setHasMenuError={setHasMenuError}
        />
        <SettingsFooter
          hasMenuError={hasMenuError}
          handleReset={handleReset}
          handleApply={handleApply}
          handleAddNew={handleAddNew}
        />
      </div>
    </>
  );
}
