export function CardVsCard({ gameButtons, personChoice, computerChoice }) {
    let defaultCardClassName =
      "flex flex-col h-35 w-25 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-2 text-center text-[16px] font-semibold text-[#F8FAFC] shadow-md";

  return (
    <>
      <div className="flex items-center justify-center gap-8">
        <div className="flex flex-col items-center justify-center gap-1">
          <button
            className={defaultCardClassName + " border-[#38D5FF] bg-[#103D70]"}
          >
            <div className="text-[34px]">
              {gameButtons.find((button) => (button.title === personChoice)).icon}
            </div>
            <div>{personChoice}</div>
          </button>
          <p className="text-[#38D5FF]">Ты</p>
        </div>

        <p className="text-[28px] font-bold text-[#B8CBE5]">VS</p>

        <div className="flex flex-col items-center justify-center gap-1">
          <button
            className={defaultCardClassName + " border-[#FFB020] bg-[#382735]"}
          >
            <div className="text-[34px]">
              {gameButtons.find((button) => (button.title === computerChoice)).icon}
            </div>
            <div>{computerChoice}</div>
          </button>
          <p className="text-[#FFB020]">Компьютер</p>
        </div>
      </div>
    </>
  );
}
