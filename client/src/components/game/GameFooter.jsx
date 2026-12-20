import { useState } from "react";
import { apiFinishGame } from "../../api/game";
import { RoundState } from "./states/RoundState";

export function GameFooter({
  secret,
  computerChoiceHex,
  personChoice,
  roundId,
  gameButtons,
  roundState,
  setRoundState,
}) {
  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <HMAC
          computerChoiceHex={computerChoiceHex}
          secret={secret}
          roundState={roundState}
        />
        <FinishGame
          gameButtons={gameButtons}
          roundId={roundId}
          personChoice={personChoice}
          roundState={roundState}
          setRoundState={setRoundState}
        />
      </div>
    </>
  );
}

function FinishGame({
  gameButtons,
  roundId,
  personChoice,
  roundState,
  setRoundState,
}) {
  const [gameResult, setGameResult] = useState();

  const onClick = () => {
    const finishGame = async () => {
      try {
        const resp = await apiFinishGame({
          cardList: gameButtons.map((button) => button.title),
          personChoice: personChoice,
          roundId: roundId,
        });

        setGameResult(resp.result);
      } catch (error) {
        console.log(`start game: ${error}`);
      }
    };

    setRoundState(RoundState.PENDING);
    finishGame();
    setRoundState(RoundState.FINISHED);
  };

  return (
    <>
      {roundState === RoundState.READY && (
        <div>
          <div>
            <button onClick={onClick}>Сразиться</button>
          </div>
          <div>
            {roundState === RoundState.FINISHED && <p>Result: {gameResult}</p>}
          </div>
        </div>
      )}
    </>
  );
}

function HMAC({ computerChoiceHex, secret, roundState }) {
  return (
    <>
      {roundState === RoundState.READY && (
        <div>
          <p>{computerChoiceHex}</p>
          <p>{secret}</p>
        </div>
      )}
    </>
  );
}
