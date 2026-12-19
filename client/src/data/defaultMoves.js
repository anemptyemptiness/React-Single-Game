import { v4 as uuidv4 } from "uuid";

export const gameButtons = [
    { id: uuidv4(), title: "Камень", visible: true, choosen: false },
    { id: uuidv4(), title: "Ножницы", visible: true, choosen: false },
    { id: uuidv4(), title: "Бумага", visible: true, choosen: false },
];
