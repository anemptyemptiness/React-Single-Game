import trashImg from "../../assets/trash.png";
import { ToastFailTopCenter } from "../toasts/ToastFailTopCenter.jsx";
import { checkCardTitleLength } from "../../utils/cardTitleValidation.js";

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

  return (
    <>
      <div className="flex h-14 items-center justify-center gap-3 rounded-xl border border-[#245184] bg-[#112748] p-2 hover:bg-[#163458]">
        <button
          ref={handleRef}
          className="cursor-grab rounded-3xl selection:cursor-grabbing active:scale-90"
        >
          <span className="text-2xl text-[#7797BD]">⠿</span>
        </button>
        <input
          className={`h-9 min-w-0 flex-1 rounded-lg border-2 bg-[#091830] text-[#F8FAFC] focus:outline-none ${checkCardTitleLength(gameButton.title) ? "border-red-600 focus:border-red-600" : "border-blue-600 focus:border-green-600"} pl-2`}
          type="text"
          value={gameButton.title}
          onChange={(e) => {
            setPotentialUpdatedButtons((prev) => {
              return prev.map((button, index) =>
                index === gameButtonIndex
                  ? { ...button, title: e.target.value }
                  : button,
              );
            });
          }}
          required={true}
        />
        <button
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-[#451D2A] active:scale-90"
          onClick={handleDeleteCard}
        >
          <img className="h-4.5 w-4.5" src={trashImg} alt="trash_pic" />
        </button>
      </div>
    </>
  );
}
