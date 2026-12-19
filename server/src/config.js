const { z } = require("zod");

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    
    CLIENT_HOST: z.string(),
    CLIENT_PORT: z.coerce.number(),
    
    SERVER_HOST: z.string(),
    SERVER_PORT: z.coerce.number(),
    
    CRYPT_ALGORITHM: z.string().max(10),
    CRYPT_SECRET: z.string(),

    REDIS_URL: z.url(),
    REDIS_ROUND_TTL: z.coerce.number(),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
    throw new Error(`Error: ${parsed.error}.\nConfiguration download is failed.`);
}

module.exports = {
    config: parsed.data,
};