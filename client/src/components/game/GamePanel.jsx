import { GameHeader } from "./GameHeader";
import { GameBody } from "./GameBody";
import { GameFooter } from "./GameFooter";
import { useEffect, useState } from "react";
import { apiStartGame } from "../../api/game";
import { RoundState } from "./states/RoundState";

export function GamePanel({ gameButtons, settingsVersion }) {
  const [personChoice, setPersonChoice] = useState();
  const [computerChoiceHex, setComputerChoiceHex] = useState();
  const [secret, setSecret] = useState();
  const [roundId, setRoundId] = useState();
  const [roundState, setRoundState] = useState(RoundState.LOADING);

  useEffect(() => {
    const startGame = async () => {
      try {
        const resp = await apiStartGame({
          cardList: gameButtons.map((button) => button.title),
        });

        setComputerChoiceHex(resp.computerChoiceHex);
        setSecret(resp.secret);
        setRoundId(resp.roundId);

      } catch (error) {
        console.log(`start game: ${error}`);
      }
    };

    startGame();
  }, [gameButtons]);

  if (computerChoiceHex && personChoice && roundState !== RoundState.READY) {
    setRoundState(RoundState.READY);
  }

  return (
    <>
      <div className="flex w-3/5 flex-col justify-center">
        <GameHeader />
        <GameBody
          gameButtons={gameButtons}
          setPersonChoice={setPersonChoice}
          settingsVersion={settingsVersion}
          roundState={roundState}
          setRoundState={setRoundState}
        />
        <GameFooter
          secret={secret}
          computerChoiceHex={computerChoiceHex}
          personChoice={personChoice}
          roundId={roundId}
          gameButtons={gameButtons}
          roundState={roundState}
          setRoundState={setRoundState}
        />
      </div>
    </>
  );
}
