import "../../styles/Settings.css";
import { useState } from "react";
import { SettingsHeader } from "./SettingsHeader";
import { SettingsBody } from "./SettingsBody";
import { SettingsFooter } from "./SettingsFooter";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter";
import { cardNames } from "../../data/cardNames";

const MAX_INPUT_LENGTH = 10;
const MIN_INPUT_LENGTH = 2;

export function SettingsMenu({
  origButtons,
  setOrigButtons,
  setIsMenuOpen,
  setSettingsVersion,
}) {
  const [potentialUpdatedButtons, setPotentialUpdatedButtons] =
    useState(origButtons);

  const handleReset = () => {
    setPotentialUpdatedButtons(origButtons);
    setSettingsVersion((prev) => prev + 1);
  };

  const handleError = (message) => {
    ToastFailTopCenter(message);
  };

  const checkSettingErrors = (gameButtons) => {
    gameButtons = gameButtons.filter((button) => button.visible);

    if (gameButtons.length < 3) {
      return "Карт должно быть не меньше 3";
    }
    if ((gameButtons.length & 1) !== 1) {
      return "Итоговое количество карт должно быть нечётным";
    }

    const set = new Set();
    for (const button of gameButtons) {
      if (button.title.length < MIN_INPUT_LENGTH || button.title.length > MAX_INPUT_LENGTH) {
        return `Максимальная длина имени - ${MAX_INPUT_LENGTH}, минимальная - ${MIN_INPUT_LENGTH}`;
      }

      set.add(button.title);
    }

    if (set.size !== gameButtons.length) {
      return "Названия карт должны быть уникальными";
    }

    return null;
  }

  let cardsLength = potentialUpdatedButtons.length;
  potentialUpdatedButtons.map((button) => {
    if (!button.visible) cardsLength -= 1;
  });

  const hasButtonChanges =
    JSON.stringify(potentialUpdatedButtons) !== JSON.stringify(origButtons);
  const settingsError = checkSettingErrors(potentialUpdatedButtons);

  const handleApply = () => {
    if (settingsError) {
      handleError(settingsError);
      return;
    }

    setOrigButtons(
      potentialUpdatedButtons.filter((button) => button.visible),
    );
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
        />
        <SettingsFooter
          hasButtonChanges={hasButtonChanges}
          handleReset={handleReset}
          handleApply={handleApply}
          handleAddNew={handleAddNew}
        />
      </div>
    </>
  );
}
