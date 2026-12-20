import { useState } from "react";
import { CarouselMoveLeftButton } from "./CarouselMoveLeftButton";
import { CarouselMoveRightButton } from "./CarouselMoveRightButton";

export function CardsCarousel({
  gameButtons,
  setPersonChoice,
  roundState,
  personChoice,
}) {
  const buttonsLength = gameButtons.length;
  const cardsPerWindow = 3;
  const cardsToRender =
    gameButtons.length === cardsPerWindow ? cardsPerWindow : 5;
  const offsetValuePx = -116;

  const [startIndex, setStartIndex] = useState(0);
  const [chosenButtonId, setChosenButtonId] = useState("");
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
      <div className="flex items-center justify-center">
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
              let btnClassName = "hover:bg-emerald-900";
              if (button.id === chosenButtonId)
                btnClassName += " bg-amber-400 ";

              return (
                <div
                  className="flex h-25 w-25 shrink-0 items-center justify-center rounded-3xl border-4 border-blue-900 bg-blue-800 text-center shadow-md"
                  key={button.id}
                >
                  <button
                    className={btnClassName}
                    onClick={() => {
                      setPersonChoice(button.title);
                      setChosenButtonId(button.id);
                    }}
                  >
                    {button.title}
                  </button>
                </div>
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
      </div>
    </>
  );
}
