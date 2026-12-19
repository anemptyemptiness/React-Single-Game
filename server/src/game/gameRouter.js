const express = require("express");
const { gameController } = require("../game/gameController.js");

const gameRouter = express.Router()

gameRouter.use("/start", gameController.startGame);
gameRouter.use("/finish", gameController.finishGame);
gameRouter.use("/check-computer-choice", gameController.checkComputerChoice);

module.exports = {
    gameRouter: gameRouter,
};
