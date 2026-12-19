import rightChevronImg from "../../assets/chevron-right.svg";

export function CarouselMoveRightButton({
  offsetValuePx,
  setCarouselOffset,
  setTransitionTransform,
  isdisabled,
}) {
  return (
    <>
      <button
        className="ml-2 shrink-0 hover:bg-emerald-900"
        onClick={() => {
          setCarouselOffset(offsetValuePx * 2);
          setTransitionTransform("transition-transform");
        }}
        isDisabled={isdisabled}
      >
        <img src={rightChevronImg} alt="right-chevron-pic" />
      </button>
    </>
  );
}
