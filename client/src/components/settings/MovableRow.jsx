import trashImg from "../../assets/trash.png";
import dndImg from "../../assets/icon_drag_and_drop.png";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter.jsx";
import { useState } from "react";

const MAX_INPUT_LENGTH = 10;
const MIN_INPUT_LENGTH = 2;

export function MoveRow({
  gameButtons,
  gameButton,
  gameButtonIndex,
  handleRef,
  setPotentialUpdatedButtons,
  setHasMenuError,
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

  const [isInputError, setIsInputError] = useState(false);

  return (
    <>
      <div className="flex w-full justify-between gap-2.5 rounded-2xl border-2 border-blue-700 p-2.5">
        <button
          ref={handleRef}
          className="rounded-3xl bg-blue-900 active:scale-90"
        >
          <img src={dndImg} width={20} alt="icon_dnd_pic" />
        </button>
        <input
          className={`flex-2 rounded-2xl border-2 focus:outline-none ${isInputError ? "border-red-600 focus:border-red-600" : "border-blue-600 focus:border-green-600"} borderred pl-2`}
          type="text"
          defaultValue={gameButton.title}
          onChange={(e) => {
            let trimmed = e.target.value.trim();
            if (
              trimmed.length >= MIN_INPUT_LENGTH &&
              trimmed.length <= MAX_INPUT_LENGTH
            ) {
              setIsInputError(false);
              setHasMenuError(false);
              return;
            }

            setIsInputError(true);
            setHasMenuError(true);
          }}
          required={true}
        />
        <button className="active:scale-90" onClick={handleDeleteCard}>
          <img width={16} src={trashImg} alt="trash_pic" />
        </button>
      </div>
      <div>
        {isInputError && (
          <p className="text-sm text-yellow-400">
            Минимальная длина: {MIN_INPUT_LENGTH}, максимальная:{" "}
            {MAX_INPUT_LENGTH}.
          </p>
        )}
      </div>
    </>
  );
}
