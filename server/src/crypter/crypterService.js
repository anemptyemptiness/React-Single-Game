const crypto = require("node:crypto");
const { createHmac, randomUUID } = require("node:crypto");
const { config } = require("../config.js");

const crypterService = {
    encryptMessage(
        roundId, 
        message, 
        secret,
    ) {
        return createHmac(
            config.CRYPT_ALGORITHM,
            secret,
        ).update(roundId + message).digest("hex");
    },

    generateRoundId() {
        return randomUUID();
    },

    generateRandomSecret() {
        return crypto.randomBytes(16).toString('hex');
    },
};

module.exports = {
    crypterService: crypterService,
};
