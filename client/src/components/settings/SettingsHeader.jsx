export function SettingsHeader({ setIsMenuOpen, cardsLength }) {
  return (
    <>
      <div className="flex shrink-0 flex-col">
        <div className="mb-2 flex justify-between text-[24px] font-bold text-[#F8FAFC]">
          <span>⚙ Настройки</span>
          <button
            onClick={() => {
              setIsMenuOpen(false);
            }}
            className={
              "text-[24px] text-[#B8CBE5] hover:text-[#F87171] active:scale-90"
            }
          >
            ✕
          </button>
        </div>

        <hr className="h-0.5 border-0 bg-[#245184]" />

        <div className="mt-4 flex justify-between items-center">
          <span className="text-[16px] font-semibold">
            Организуй порядок карт
          </span>
          <span className="shrink-0 rounded-full bg-[#103D70] px-3 py-1 text-xs text-[#38D5FF]">
            Карт: {cardsLength}
          </span>
        </div>

        <div className="text-[14px] text-[#B8CBE5]">
          <span>Захвати, чтобы переместить. Ещё можно менять имя.</span>
        </div>
      </div>
    </>
  );
}
