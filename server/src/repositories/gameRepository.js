const { redis } = require("../db/redis.js");
const { config } = require("../config.js");

const COMPUTER_CHOICE_SUFFIX = ":computerChoice";
const SECRET_SUFFIX = ":secret";

const gameRepository = {
    async saveComputerChoice(
        roundId,
        computerChoice,
    ) {
        try {
            await redis.set(roundId + COMPUTER_CHOICE_SUFFIX, computerChoice, {
                EX: config.REDIS_ROUND_TTL,
                NX: true,
            });
        } catch (err) {
            console.log(`Redis error: ${err}`);
        }
    },

    async getComputerChoice(roundId) {
        try {
            const computerChoice = await redis.get(roundId + COMPUTER_CHOICE_SUFFIX);
            return computerChoice;
        } catch (err) {
            console.log(`Repository getComputerChoice error: ${err}`);
        }
    },

    async saveRoundSecret(
        roundId,
        secret,
    ) {
        try {
            await redis.set(roundId + SECRET_SUFFIX, secret, {
                EX: config.REDIS_ROUND_TTL,
                NX: true,
            });
        } catch (err) {
            console.log(`Repository saveRoundSecret error: ${err}`);
        }
    },

    async getRoundSecret(roundId) {
        try {
            const secret = await redis.get(roundId + SECRET_SUFFIX);
            return secret;
        } catch (err) {
            console.log(`Repository saveRoundSecret error: ${err}`);
        }
    },
}

module.exports = {
    gameRepository: gameRepository,
};
