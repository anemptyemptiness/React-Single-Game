import { GameHeader } from "./GameHeader";
import { GameBody } from "./GameBody";
import { GameFooter } from "./GameFooter";
import { useState } from "react";

export function GamePanel({ gameButtons, settingsVersion }) {
  const [personChoice, setPersonChoice] = useState();

  return (
    <>
      <div className="flex h-full w-3/5 items-center justify-center">
        <GameHeader />
        <GameBody
          gameButtons={gameButtons}
          setPersonChoice={setPersonChoice}
          settingsVersion={settingsVersion}
        />
        <GameFooter />
      </div>
    </>
  );
}