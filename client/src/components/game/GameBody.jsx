import { CardsCarousel } from "../carousel/CardsCarousel";

export function GameBody({
  gameButtons,
  personChoice,
  setPersonChoice,
  roundState,
  settingsVersion,
  computerChoice,
}) {
  return (
    <>
      <CardsCarousel
        key={settingsVersion}
        gameButtons={gameButtons}
        setPersonChoice={setPersonChoice}
        roundState={roundState}
        personChoice={personChoice}
        computerChoice={computerChoice}
      />
    </>
  );
}
