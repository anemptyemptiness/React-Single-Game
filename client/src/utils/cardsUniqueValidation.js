export function checkCardsUnique(cards, newCard) {
    console.log(newCard)

    const map = new Map();

    for (let i = 0; i < cards.length; i++) {
        map.set(cards.at(i).title.trim(), null);
    }

    return map.has(newCard.title.trim());
}