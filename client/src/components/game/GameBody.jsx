import { CardsCarousel } from "../carousel/CardsCarousel";

export function GameBody({
  gameButtons,
  personChoice,
  setPersonChoice,
  roundState,
  settingsVersion,
}) {
  return (
    <>
      <CardsCarousel
        key={settingsVersion}
        gameButtons={gameButtons}
        setPersonChoice={setPersonChoice}
        roundState={roundState}
        personChoice={personChoice}
      />
    </>
  );
}
