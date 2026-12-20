const express = require("express");
const cors = require("cors");
const { config } = require("./config.js");
const { gameRouter } = require("./game/gameRouter.js");
const { connectRedis, disconnectRedis } = require("./db/redis.js");

const app = express();

app.use(cors({
    origin: `http://${config.CLIENT_HOST}:${config.CLIENT_PORT}`,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["*"],
}));
app.use(express.json());

app.use("/api/game", gameRouter);

async function start() {
    try {
        await connectRedis();

        const server = app.listen(
            config.SERVER_PORT,
            config.SERVER_HOST,
            () => console.log(`Server has started at ${config.SERVER_HOST}:${config.SERVER_PORT}`),
        );
        
        let isShuttingDown = false;

        const cleanup = (signal) => {
            if (isShuttingDown) return;
            isShuttingDown = true;
            console.log(`${signal} signal received. Starting graceful shutdown...`);

            // Страховочный таймер, если соединения зависнут
            const forceExitTimeout = setTimeout(() => {
                console.error('Could not close connections in time, forcefully shutting down');
                process.exit(1);
            }, 10000);
            forceExitTimeout.unref();

            server.close(async (err) => {
                if (err) console.error('Error closing HTTP server:', err);
                console.log('Closed out remaining HTTP connections');

                try {
                    await disconnectRedis();
                    console.log('Disconnected from Redis');
                } catch (redisErr) {
                    console.error('Error disconnecting Redis:', redisErr);
                } finally {
                    process.exit(err ? 1 : 0);
                }
            });

            process.on('SIGTERM', () => cleanup('SIGTERM'));
            process.on('SIGINT', () => cleanup('SIGINT'));
        };
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}

start();