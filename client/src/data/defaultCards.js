import { v4 as uuidv4 } from "uuid";

export class Card {
    constructor(title, icon) {
        this.id = uuidv4();
        this.title = title;
        this.visible = true;
        this.choosen = false;
        this.icon = icon;
    }
}

export const gameButtons = [
    new Card("Камень", "🪨"),
    new Card("Бумага", "📄"),
    new Card("Ножницы", "✂️"),
];