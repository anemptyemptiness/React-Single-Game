import { SettingsButton } from "./SettingsButton";

export function SettingsFooter({
  hasMenuError,
  handleReset,
  handleApply,
  handleAddNew,
}) {
  return (
    <>
      <div className="mt-4 shrink-0">
        <div className="flex h-10 w-full flex-row items-center justify-center rounded-md border-2 border-blue-300">
          <button
            onClick={handleAddNew}
            className={"text-blue-300 active:scale-90"}
          >
            Добавить карту
          </button>
        </div>

        <div className="mt-2 flex w-full gap-4">
          <div className="flex flex-1 gap-2">
            <div className="flex flex-1 items-center justify-center rounded-md border-2 border-blue-300">
              <SettingsButton
                className={"text-blue-300 active:scale-90"}
                hasMenuError={hasMenuError}
                title={"Сбросить"}
                onClick={handleReset}
              />
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center rounded-md border-2 border-blue-300">
            <SettingsButton
              className={"text-blue-300 active:scale-90"}
              hasMenuError={hasMenuError}
              title={"Применить"}
              onClick={handleApply}
            />
          </div>
        </div>
      </div>
    </>
  );
}
