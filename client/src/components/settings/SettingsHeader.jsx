import { SettingsButton } from "./SettingsButton";

export function SettingsHeader({
  setIsMenuOpen,
  cardsLength,
}) {
  return (
    <>
      <div className="flex shrink-0 flex-col">
        <div className="mb-2 flex justify-between">
          <span className="">⚙ Настройки</span>
          <SettingsButton
            onClick={() => {
              setIsMenuOpen(false);
            }}
            className={"hover:text-red-500 active:scale-90"}
            title={"✕"}
          />
        </div>

        <hr className="h-0.5 border-0 bg-gray-600" />

        <div className="mt-4 flex justify-between">
          <span>Организуй порядок карт</span>
          <span className="settings-menu-info-text-right shrink rounded-b-2xl bg-green-800 pr-2 pl-2 text-xs">
            Количество: {cardsLength}
          </span>
        </div>

        <div className="text-sm">
          <span>Захвати, чтобы переместить. Ещё можно менять имя.</span>
        </div>
      </div>
    </>
  );
}
