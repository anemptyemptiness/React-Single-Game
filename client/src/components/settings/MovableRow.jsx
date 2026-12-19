import trashImg from "../../assets/trash.png";
import dndImg from "../../assets/icon_drag_and_drop.png";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter.jsx";
import { useState } from "react";

const MAX_INPUT_LENGTH = 10;
const MIN_INPUT_LENGTH = 5;

export function MoveRow({
  gameButtons,
  gameButton,
  gameButtonIndex,
  handleRef,
  setPotentialUpdatedButtons,
}) {
  const handleDeleteCard = () => {
    if (gameButtonIndex < 0) {
      ToastFailTopCenter("Некорректный индекс");
      return;
    }
    if (gameButtonIndex >= gameButtons.length) {
      ToastFailTopCenter("Некорректный индекс");
      return;
    }

    setPotentialUpdatedButtons((prev) => {
      return prev.map((button, index) =>
        index === gameButtonIndex ? { ...button, visible: false } : button,
      );
    });
  };

  const [inputValue, setInputValue] = useState("");

  const handleBlur = () => {
    const trimmed = inputValue.trim();
    if (
      trimmed.length < MIN_INPUT_LENGTH ||
      trimmed.length > MAX_INPUT_LENGTH
    ) {
      setInputValue(gameButton.title);
      return;
    }

    setPotentialUpdatedButtons((prev) =>
      prev.map((button, index) =>
        index === gameButtonIndex ? { ...button, title: trimmed } : button,
      ),
    );
  };

  return (
    <div className="flex w-full justify-between gap-2.5 rounded-2xl border-2 border-blue-700 p-2.5">
      <button
        ref={handleRef}
        className="rounded-3xl bg-blue-900 active:scale-90"
      >
        <img src={dndImg} width={20} alt="icon_dnd_pic" />
      </button>
      <input
        className={"flex-2 rounded-2xl border-2 border-blue-600 pl-2"}
        type="text"
        defaultValue={inputValue || gameButton.title}
        onChange={(e) => setInputValue(e.target.value)}
        onBlur={handleBlur}
        required={true}
      />
      <button className="active:scale-90" onClick={handleDeleteCard}>
        <img width={16} src={trashImg} alt="trash_pic" />
      </button>
    </div>
  );
}
