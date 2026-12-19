const { createClient } = require("redis");
const { config } = require("../config.js");

const redis = createClient({
  url: config.REDIS_URL,
  socket: {
    connectTimeout: 5000,
    reconnectStrategy: (retries) => {
      if (retries > 5) {
        console.error('Redis: превышено максимальное число попыток переподключения');
        return new Error('Redis connection retries exhausted');
      }
      return Math.min(retries * 100, 3000);
    },
  },
});

redis.on('error', (err) => {
  console.error('Redis Client Error:', err);
});

redis.on('connect', () => {
  console.log('Redis: установка соединения...');
});

redis.on('ready', () => {
  console.log('Redis: готов к работе');
});

redis.on('reconnecting', () => {
  console.warn('Redis: переподключение...');
});

async function connectRedis() {
  if (!redis.isOpen) {
    await redis.connect();
  }
}

async function disconnectRedis() {
  if (redis.isOpen) {
    await redis.quit();
  }
}

module.exports = {
    redis: redis,
    connectRedis: connectRedis,
    disconnectRedis: disconnectRedis,
};
