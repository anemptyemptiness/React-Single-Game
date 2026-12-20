export function checkCardsUnique(cards, newCard) {
    const set = new Set();

    for (let i = 0; i < cards.length; i++) {
        set.add(cards.at(i).title.trim());
    }

    return set.has(newCard.title.trim());
}