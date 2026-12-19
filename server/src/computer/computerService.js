const { randomInt } = require("node:crypto");
const { encryptMessage } = require("../crypter/crypterService.js");

const computerService = {
    doComputerChoice(cardList) {
        return cardList.at(randomInt(cardList.length));
    },
};

module.exports = {
    computerService: computerService,
};