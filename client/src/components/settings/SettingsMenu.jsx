import { useState } from "react";
import { SettingsHeader } from "./SettingsHeader";
import { SettingsBody } from "./SettingsBody";
import { SettingsFooter } from "./SettingsFooter";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter";
import { checkCardTitleLength, MAX_INPUT_LENGTH, MIN_INPUT_LENGTH } from "../../utils/cardTitleValidation";
import { generateWord } from "../../utils/generateCardName";
import { Card } from "../../data/defaultCards.js";
import { checkCardsUnique } from "../../utils/cardsUniqueValidation";
import { generateIcon } from "../../utils/generateCardIcon.js";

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
      if (checkCardTitleLength(button.title)) {
        return `Максимальная длина имени - ${MAX_INPUT_LENGTH}, минимальная - ${MIN_INPUT_LENGTH}`;
      }

      set.add(button.title.trim());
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
    let newCard = new Card(generateWord(), generateIcon());

    while (checkCardsUnique(potentialUpdatedButtons, newCard)) newCard = new Card(generateWord());

      setPotentialUpdatedButtons([
        ...potentialUpdatedButtons,
        newCard,
      ]);
  };

  return (
    <>
      <div
        className="flex flex-col h-[560px] max-h-[85vh] w-[520px] max-w-[90vw] border border-[#245184] bg-[#0B1930] rounded-3xl p-6"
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
