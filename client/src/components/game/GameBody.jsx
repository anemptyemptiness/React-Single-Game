import { CardsCarousel } from "../carousel/CardsCarousel";

export function GameBody({ gameButtons, setPersonChoice, settingsVersion }) {
  return (
    <>
      <CardsCarousel
        key={settingsVersion}
        gameButtons={gameButtons}
        setPersonChoice={setPersonChoice}
      />
    </>
  );
}
