import { GameHeader } from "./GameHeader";
import { GameBody } from "./GameBody";
import { GameFooter } from "./GameFooter";
import { useCallback, useEffect, useState } from "react";
import { RoundState } from "./states/RoundState";
import { apiCheckComputerChoice, apiFinishGame, apiStartGame } from "../../api/game";

export function GamePanel({ gameButtons, settingsVersion }) {
  const [personChoice, setPersonChoice] = useState(null);
  const [computerChoiceHex, setComputerChoiceHex] = useState(null);
  const [secret, setSecret] = useState();
  const [roundId, setRoundId] = useState();
  const [roundState, setRoundState] = useState(RoundState.LOADING);
  const [computerChoice, setComputerChoice] = useState();
  const [gameResult, setGameResult] = useState();
  const [isHexMatch, setIsHexMatch] = useState();

  console.log(roundState);
  console.log(personChoice);

  const startGame = useCallback(async () => {
    try {
      const resp = await apiStartGame({
        cardList: gameButtons.map((button) => button.title),
      });

      setComputerChoiceHex(resp.computerChoiceHex);
      setRoundId(resp.roundId);
      setRoundState(RoundState.READY);
      setComputerChoice(null);
      setPersonChoice(null);
      setSecret(null);
      setGameResult(null);
      setIsHexMatch(null);

      return resp;
    } catch (error) {
      console.log(`start game: ${error}`);
    }
  }, [gameButtons])

  const finishGame = useCallback(async () => {
    try {
      console.log("FINISH CALLED");
      setRoundState(RoundState.PENDING);

      const resp = await apiFinishGame({
        cardList: gameButtons.map((button) => button.title),
        personChoice: personChoice,
        roundId: roundId,
      });

      setGameResult(resp.result);
      setSecret(resp.secret);
      setRoundState(RoundState.FINISHED);
      setPersonChoice(null);

      return resp;
    } catch (error) {
      setRoundState(RoundState.READY);
      console.log(`start game: ${error}`);
    }
  }, [gameButtons, personChoice, roundId])

  const checkComputerChoice = useCallback(async () => {
    try {
      const resp = await apiCheckComputerChoice({
        computerChoiceHex: computerChoiceHex,
        roundId: roundId,
      });

      setComputerChoice(resp.computerChoice);
      setIsHexMatch(resp.isHexMatch);

      return resp;
    } catch (error) {
      console.log(`check computer choice: ${error}`);
    }
  }, [computerChoiceHex, roundId])

  useEffect(() => {
    const f = async () => {
      await startGame();
    }

    f();
  }, [startGame]);

  return (
    <>
      <div className="flex w-3/5 flex-col justify-center">
        <GameHeader />
        <GameBody
          gameButtons={gameButtons}
          personChoice={personChoice}
          setPersonChoice={setPersonChoice}
          roundState={roundState}
          settingsVersion={settingsVersion}
        />
        <GameFooter
          roundState={roundState}
          personChoice={personChoice}
          computerChoiceHex={computerChoiceHex}
          secret={secret}
          computerChoice={computerChoice}
          gameResult={gameResult}
          startGame={startGame}
          finishGame={finishGame}
          checkComputerChoice={checkComputerChoice}
          isHexMatch={isHexMatch}
        />
      </div>
    </>
  );
}
