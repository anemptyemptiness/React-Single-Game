import { RoundState } from "./states/RoundState";

export function GameHeader({ roundState, gameResult }) {
  let className = "text-center text-[32px] font-bold";

  const isStateLoading = roundState === RoundState.LOADING;
  const isStateReady = roundState === RoundState.READY;
  const isStatePending = roundState === RoundState.PENDING;
  const isStateFinished = roundState === RoundState.FINISHED;
  const isWin = gameResult === "win";
  const isLose = gameResult === "lose";
  const isDraw = gameResult === "draw";

  if (isStateLoading) className += " text-[#F8FAFC]";
  if (isStateReady) className += " text-[#F8FAFC]";
  if (isStatePending) className += " text-[#FBBF24]";
  if (isStateFinished && isWin) className += " text-[#34D399]";
  if (isStateFinished && isLose) className += " text-[#F87171]";
  if (isStateFinished && isDraw) className += " text-[#FBBF24]";

  return (
    <>
      <div>
        <h1 className={className}>
          {isStateLoading && "Подготовка раунда..."}
          {isStateReady && "Выбери ход"}
          {isStatePending && "Сражаемся..."}
          {isStateFinished && isWin && "Победа!"}
          {isStateFinished && isLose && "Поражение"}
          {isStateFinished && isDraw && "Ничья"}
        </h1>
        <p className="text-center text-[16px] font-normal text-[#B8CBE5]">
          {isWin
            ? "Ты одолел компьютер!"
            : isLose
              ? "Попробуем ещё раз?"
              : isDraw
                ? "Вы выбрали одинаковые карты"
                : "Компьютер уже сделал свой ход"}
        </p>
      </div>
    </>
  );
}
