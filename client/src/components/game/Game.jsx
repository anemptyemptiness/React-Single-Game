import { Player } from "./Player";
import { GamePanel } from "./GamePanel";

export function Game({ gameButtons, settingsVersion }) {
  return (
    <>
      <div className="flex flex-1 w-full max-w-[1440px] mx-auto items-center">
        <LeftPlayer />
        <GamePanel
          gameButtons={gameButtons}
          settingsVersion={settingsVersion}
        />
        <RightPlayer />
      </div>
    </>
  );
}

function LeftPlayer() {
  return (
    <>
      <div className="flex h-full w-1/5 items-center justify-center">
        <Player isPerson={true}></Player>
      </div>
    </>
  );
}

function RightPlayer() {
  return (
    <>
      <div className="flex h-full w-1/5 items-center justify-center">
        <Player isPerson={false}></Player>
      </div>
    </>
  );
}
