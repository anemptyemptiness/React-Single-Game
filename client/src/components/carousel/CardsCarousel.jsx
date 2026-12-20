import { useState } from "react";
import { CarouselMoveLeftButton } from "./CarouselMoveLeftButton";
import { CarouselMoveRightButton } from "./CarouselMoveRightButton";
import { RoundState } from "../game/states/RoundState";
import { CardVsCard } from "../game/CardVsCard";

export function CardsCarousel({
  gameButtons,
  setPersonChoice,
  roundState,
  personChoice,
  computerChoice,
}) {
  return (
    <>
      <div className="flex items-center justify-center">
        {roundState === RoundState.FINISHED && (
          <CardVsCard
            gameButtons={gameButtons}
            personChoice={personChoice}
            computerChoice={computerChoice}
          />
        )}
        {roundState !== RoundState.FINISHED && (
          <Carousel
            gameButtons={gameButtons}
            personChoice={personChoice}
            setPersonChoice={setPersonChoice}
            roundState={roundState}
          />
        )}
      </div>
    </>
  );
}

function Carousel({ gameButtons, personChoice, setPersonChoice, roundState }) {
  const buttonsLength = gameButtons.length;
  const cardsPerWindow = 3;
  const cardsToRender =
    gameButtons.length === cardsPerWindow ? cardsPerWindow : 5;
  const offsetValuePx = -116;

  const [startIndex, setStartIndex] = useState(0);
  const [carouselOffset, setCarouselOffset] = useState(
    buttonsLength === cardsPerWindow ? 0 : offsetValuePx,
  );
  const [transitionTransform, setTransitionTransform] =
    useState("transition-none");

  const buttonSlice = [];
  for (let i = 0; i < cardsToRender; i++)
    if (buttonsLength === cardsPerWindow)
      buttonSlice.push(gameButtons.at((i + buttonsLength) % buttonsLength));
    else
      buttonSlice.push(
        gameButtons.at((startIndex - 1 + i + buttonsLength) % buttonsLength),
      );

  return (
    <>
      {buttonsLength > cardsPerWindow && (
        <CarouselMoveLeftButton
          offsetValuePx={offsetValuePx}
          setCarouselOffset={setCarouselOffset}
          setTransitionTransform={setTransitionTransform}
          isdisabled={transitionTransform !== "transition-none"}
        />
      )}

      <div className="w-[332px] overflow-hidden">
        <div
          className={`flex gap-4 ${transitionTransform} duration-300`}
          style={{ transform: `translateX(${carouselOffset}px)` }}
          onTransitionEnd={() => {
            setTransitionTransform("transition-none");
            setCarouselOffset(offsetValuePx);

            if (carouselOffset > offsetValuePx)
              setStartIndex((startIndex - 1 + buttonsLength) % buttonsLength);
            else
              setStartIndex((startIndex + 1 + buttonsLength) % buttonsLength);
          }}
        >
          {buttonSlice.map((button) => {
            let defaultStyle =
              "flex flex-col h-35 w-25 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-2 text-center text-[16px] font-semibold text-[#F8FAFC] shadow-md";
            const hoverColors = " hover:border-[#3B82F6] hover:bg-[#193B64] ";
            const unselectedColors = "border-[#295080] bg-[#112748]";
            const selectedColors = "bg-[#103D70] border-[#38D5FF]";

            let cardStyles = [defaultStyle, hoverColors, unselectedColors];

            if (button.title === personChoice) {
              cardStyles.pop();
              cardStyles.push(selectedColors);
            }

            return (
              <button
                className={cardStyles.join("")}
                key={button.id}
                onClick={() => {
                  if (roundState === RoundState.READY)
                    setPersonChoice(button.title);
                }}
              >
                <div className="text-[34px]">{button.icon}</div>
                <div>{button.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {buttonsLength > 3 && (
        <CarouselMoveRightButton
          offsetValuePx={offsetValuePx}
          setCarouselOffset={setCarouselOffset}
          setTransitionTransform={setTransitionTransform}
          isdisabled={transitionTransform !== "transition-none"}
        />
      )}
    </>
  );
}
