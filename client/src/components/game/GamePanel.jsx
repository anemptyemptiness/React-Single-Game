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
  const [algorithm, setAlgorithm] = useState();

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
      setRoundState(RoundState.PENDING);

      const resp = await apiFinishGame({
        cardList: gameButtons.map((button) => button.title),
        personChoice: personChoice,
        roundId: roundId,
      });

      setGameResult(resp.result);
      setSecret(resp.secret);
      setAlgorithm(resp.algorithm);
      setComputerChoice(resp.computerChoice);
      setRoundState(RoundState.FINISHED);

      return resp;
    } catch (error) {
      setRoundState(RoundState.READY);
      console.log(`finish game: ${error}`);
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
      <div className="flex w-3/5 items-center justify-center">
        <div className="flex min-h-140 max-w-150 min-w-150 flex-col gap-8 rounded-3xl border border-[#245184] bg-[#300b1a] p-8">
          <GameHeader roundState={roundState} gameResult={gameResult} />
          <GameBody
            gameButtons={gameButtons}
            personChoice={personChoice}
            computerChoice={computerChoice}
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
            roundId={roundId}
            algorithm={algorithm}
          />
        </div>
      </div>
    </>
  );
}
