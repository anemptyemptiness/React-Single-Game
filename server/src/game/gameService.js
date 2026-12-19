const { crypterService } = require("../crypter/crypterService.js");
const { computerService } = require("../computer/computerService.js");
const { gameRepository } = require("../repositories/gameRepository.js");

const gameService = {
    checkCardList(cardList) {
        if (cardList.length < 3) {
            throw new Error("game logic: not enough cards to choose winner");
        }
        if ((cardList.length & 1) !== 1) {
            throw new Error("game logic: cards count must be odd");
        }
    },

    isPersonWin(
        cardList, 
        computerChoice, 
        personChoice,
    ) {
        this.checkCardList(cardList);
        
        const computerChoiceIndex = cardList.indexOf(computerChoice);
        const personChoiceIndex = cardList.indexOf(personChoice);

        if (computerChoiceIndex === -1 || personChoiceIndex === -1) {
            throw new Error("game logic: unknown choice");
        }

        if (computerChoiceIndex === personChoiceIndex) {
            return "draw";
        }

        const n = cardList.length;
        const pathsToWin = (n - 1) / 2;
        const distance = ((personChoiceIndex - computerChoiceIndex) + n) % n;
        
        return distance <= pathsToWin ? "win" : "lose";
    },

    async startGame(cardList) {
        const roundId = crypterService.generateRoundId();
        const computerChoice = computerService.doComputerChoice(cardList);
        const secret = crypterService.generateRandomSecret();

        await gameRepository.saveComputerChoice(roundId, computerChoice);
        await gameRepository.saveRoundSecret(roundId, secret);

        return {
            roundId: roundId,
            computerChoiceHex: crypterService.encryptMessage(roundId, computerChoice, secret),
            secret: secret,
        };
    },

    finishGame(
        cardList,
        personChoice,
        computerChoice,
    ) {
        return this.isPersonWin(cardList, computerChoice, personChoice);
    },

    async checkComputerChoice(
        prevHex,
        roundId,
    ) {
        const computerChoice = await this.getComputerChoice(roundId); 
        const secret = await this.getRoundSecret(roundId);
        
        return {
            computerChoice: computerChoice,
            isHexMatch: prevHex === crypterService.encryptMessage(roundId, computerChoice, secret),
        };
    },

    async getComputerChoice(roundId) {
        const computerChoice = await gameRepository.getComputerChoice(roundId);
        return computerChoice;
    },

    async getRoundSecret(roundId) {
        const secret = await gameRepository.getRoundSecret(roundId);
        return secret;
    },
};

module.exports = {
    gameService: gameService,
};
