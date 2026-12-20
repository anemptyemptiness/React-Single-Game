export const MAX_INPUT_LENGTH = 10;
export const MIN_INPUT_LENGTH = 2;

export function checkCardTitleLength(cardTitle) {
    return cardTitle.length < MIN_INPUT_LENGTH || cardTitle.length > MAX_INPUT_LENGTH
}