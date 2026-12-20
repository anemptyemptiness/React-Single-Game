import { v4 as uuidv4 } from "uuid";
import { generateWord } from "../utils/generateCardName";

const DEFAULT_CARD_COUNT = 3;

export class Card {
    constructor(title) {
        this.id = uuidv4();
        this.title = title;
        this.visible = true;
        this.choosen = false;
    }
}

export const gameButtons = [];

for (let i = 0; i < DEFAULT_CARD_COUNT; i++) {
    gameButtons.push(new Card(generateWord()));
}
