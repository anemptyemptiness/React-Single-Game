import { useState } from "react";
import { RoundState } from "./states/RoundState";

export function GameFooter({
  roundState,
  personChoice,
  computerChoiceHex,
  secret,
  startGame,
  finishGame,
  checkComputerChoice,
  isHexMatch,
  roundId,
  algorithm,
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
          <>
            <HMAC computerChoiceHex={computerChoiceHex} />
            <RestartGame onClick={startGame} />
          </>
        )}
        {roundState === RoundState.FINISHED && (
          <CheckComputerChoice
            onClick={checkComputerChoice}
            isHexMatch={isHexMatch}
            secret={secret}
            roundId={roundId}
            algorithm={algorithm}
          />
        )}
      </div>
    </>
  );
}

function FinishGame({ onClick, isDisabled }) {
  return (
    <>
      <button
        className="mt-4 h-[48px] w-full rounded-[12px] border border-[#409EFF] bg-[#1765ED] text-[20px] font-bold hover:bg-[#287AFF] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={onClick}
        disabled={isDisabled}
      >
        Сразиться
      </button>
    </>
  );
}

function RestartGame({ onClick }) {
  return (
    <>
      <button
        className="mt-4 h-[48px] w-full rounded-[12px] border border-[#409EFF] bg-[#1765ED] text-[18px] font-bold hover:bg-[#287AFF] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        onClick={onClick}
      >
        Сыграть ещё
      </button>
    </>
  );
}

function CheckComputerChoice({
  onClick,
  isHexMatch,
  secret,
  roundId,
  algorithm,
}) {
  let pClassName = isHexMatch ? "text-[#34D399]" : "text-[#F87171]";

  return (
    <>
      <div>
        <details
          className="mt-6 cursor-pointer bg-transparent text-[16px] font-semibold text-[#67D4FF] hover:underline"
          onClick={onClick}
        >
          <summary className="text-center">Проверить честность</summary>
          <div className="flex flex-col items-center justify-center">
            <p className={pClassName}>
              {isHexMatch ? "Хеши совпали" : "Хеши НЕ совпали!"}
            </p>
            <p>Секрет: {secret}</p>
            <p>ID раунда: {roundId}</p>
            <p>Алгоритм: {algorithm.toUpperCase()}</p>
          </div>
        </details>
      </div>
    </>
  );
}

function HMAC({ computerChoiceHex }) {
  const [copied, setCopied] = useState(false);

  const copyHex = async () => {
    try {
      await navigator.clipboard.writeText(computerChoiceHex);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.log(`copy hex: ${error}`);
    }
  };

  return (
    <>
      <div className="flex h-[52px] w-full items-center justify-between gap-4 rounded-[12px] border border-[#245184] bg-[#061126] px-4">
        <p className="text-[14px] font-bold text-[#93B9E5]">HMAC</p>
        <p className="font-mono text-[14px] text-[#E2E8F0]">{`${computerChoiceHex.slice(0, 16)}...${computerChoiceHex.slice(-10)}`}</p>
        <button className="text-[16px] text-[#B8DEFF]" onClick={copyHex}>
          {copied ? "Скопировано!" : "⧉"}
        </button>
      </div>
    </>
  );
}
