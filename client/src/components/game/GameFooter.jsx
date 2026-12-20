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
  isHexMatch,
}) {
  return (
    <>
      <div className="flex flex-col items-center justify-center">
        {roundState === RoundState.READY && (
          <HMAC computerChoiceHex={computerChoiceHex} />
        )}
        {roundState === RoundState.READY && (
          <FinishGame onClick={finishGame} isDisabled={personChoice === null} />
        )}
        {roundState === RoundState.FINISHED && (
          <GameResult
            gameResult={gameResult}
            computerChoice={computerChoice}
            secret={secret}
            isHexMatch={isHexMatch}
          />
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

function GameResult({ gameResult, computerChoice, secret, isHexMatch }) {
  return (
    <>
      <div>
        <p>Result: {gameResult}</p>
        <p>ComputerChoice: {computerChoice}</p>
        <p>Secret: {secret}</p>
        {isHexMatch && <p>Hex Match? - {String(isHexMatch)}</p>}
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

function HMAC({ computerChoiceHex }) {
  return (
    <>
      <div>
        <p>{computerChoiceHex}</p>
      </div>
    </>
  );
}
