import leftChevronImg from "../../assets/chevron-left.svg";

export function CarouselMoveLeftButton({
  offsetValuePx,
  setCarouselOffset,
  setTransitionTransform,
  isdisabled,
}) {
  return (
    <>
      <button
        className="mr-2 shrink-0 hover:bg-emerald-900"
        onClick={() => {
          setCarouselOffset(offsetValuePx * 0);
          setTransitionTransform("transition-transform");
        }}
        isDisabled={isdisabled}
      >
        <img src={leftChevronImg} alt="left-chevron-pic" />
      </button>
    </>
  );
}
