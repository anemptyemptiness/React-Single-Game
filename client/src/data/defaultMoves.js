import { v4 as uuidv4 } from "uuid";

export class Card {
    constructor(title) {
        this.id = uuidv4();
        this.title = title;
        this.visible = true;
        this.choosen = false;
    }
}

export const gameButtons = [
    new Card("Камень"),
    new Card("Ножницы"),
    new Card("Бумага"),
];