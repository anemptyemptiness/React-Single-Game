import { SettingsButton } from "./SettingsButton";

export function SettingsFooter({
  hasButtonChanges,
  handleReset,
  handleApply,
  handleAddNew,
}) {
  const buttonsStyles =
    " active:scale-95 ransition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <>
      <div className="mt-4 shrink-0">
        <div className="flex">
          <SettingsButton
            className={
              "h-11 w-full rounded-xl border-dashed border-[#3B82F6] bg-[#112748] text-[#67D4FF] hover:bg-[#410f36] active:scale-90" +
              buttonsStyles
            }
            title={"Добавить карту"}
            onClick={handleAddNew}
          />
        </div>

        <div className="mt-2 flex gap-4">
          <div className="flex flex-1 gap-2">
            <div className="flex flex-1 items-center justify-center">
              <SettingsButton
                className={
                  "h-12 flex-1 rounded-xl border border-[#295080] bg-[#112748] font-semibold text-[#B8CBE5] hover:bg-[#193B64]" +
                  buttonsStyles
                }
                hasButtonChanges={hasButtonChanges}
                title={"Сбросить"}
                onClick={handleReset}
              />
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <SettingsButton
              className={
                "h-12 flex-1 rounded-xl border border-[#409EFF] bg-[#1765ED] font-semibold text-[#FFFFFF] hover:bg-[#287AFF]" +
                buttonsStyles
              }
              hasButtonChanges={hasButtonChanges}
              title={"Применить"}
              onClick={handleApply}
            />
          </div>
        </div>
      </div>
    </>
  );
}
