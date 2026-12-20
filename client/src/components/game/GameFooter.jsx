import { RoundState } from "./states/RoundState";

export function GameFooter({
  roundState,
  personChoice,
  computerChoiceHex,
  secret,
  computerChoice,
  gameResult,
  startGame,
  finishGame,
  checkComputerChoice,
}) {
  return (
    <>
      <div className="flex flex-col items-center justify-center">
        {roundState === RoundState.READY && (
          <HMAC computerChoiceHex={computerChoiceHex} secret={secret} />
        )}
        {roundState === RoundState.READY && (
          <FinishGame onClick={finishGame} isDisabled={personChoice === undefined} />
        )}
        {roundState === RoundState.FINISHED && (
          <GameResult gameResult={gameResult} computerChoice={computerChoice} />
        )}
        {roundState === RoundState.FINISHED && (
          <RestartGame onClick={startGame} />
        )}
        {roundState === RoundState.FINISHED && (
          <CheckComputerChoice onClick={checkComputerChoice} />
        )}
      </div>
    </>
  );
}

function FinishGame({ onClick, isDisabled }) {
  return (
    <>
      <div>
        <button onClick={onClick} disabled={isDisabled}>
          Сразиться
        </button>
      </div>
    </>
  );
}

function GameResult({ gameResult, computerChoice }) {
  return (
    <>
      <div>
        <p>{gameResult}</p>
        <p>{computerChoice}</p>
      </div>
    </>
  );
}

function RestartGame({ onClick }) {
  return (
    <>
      <div>
        <button onClick={onClick}>Сыграть ещё</button>
      </div>
    </>
  );
}

function CheckComputerChoice({ onClick }) {
  return (
    <>
      <div>
        <button onClick={onClick}>Проверить результат</button>
      </div>
    </>
  );
}

function HMAC({ computerChoiceHex, secret }) {
  return (
    <>
      <div>
        <p>{computerChoiceHex}</p>
        <p>{secret}</p>
      </div>
    </>
  );
}
