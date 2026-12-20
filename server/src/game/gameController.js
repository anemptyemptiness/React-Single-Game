const config = require("../config.js");
const { gameService } = require("./gameService.js");

const gameController = {
    async startGame(req, resp, next) {
        try {
            const { cardList } = req.body;

            gameService.checkCardList(cardList);
            
            return resp.json(await gameService.startGame(cardList));
        } catch (err) {
            next(err);
        }
    },

    async finishGame(req, resp, next) {
        try {
            const { 
                roundId,
                cardList,
                personChoice,
            } = req.body;

            gameService.checkCardList(cardList);

            const computerChoice = await gameService.getComputerChoice(roundId);
            const secret = await gameService.getRoundSecret(roundId);
            const result = gameService.finishGame(
                cardList, 
                personChoice, 
                computerChoice,
            );

            return resp.json({ 
                result: result,
                secret: secret,
                computerChoice: computerChoice,
                algorithm: config.config.CRYPT_ALGORITHM,
            });
        } catch (err) {
            next(err);
        }
    },

    async checkComputerChoice(req, resp, next) {
        try {
            return resp.json(await gameService.checkComputerChoice(req.body.computerChoiceHex, req.body.roundId));
        } catch (err) {
            next(err);
        }
    },
};

module.exports = {
    gameController: gameController,
};
