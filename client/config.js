// import { z } from "zod";

// const envSchema = z.object({
//     NODE_ENV: z.enum(["development", "production"]).default("development"),
//     CLIENT_HOST: z.url(),
//     CLIENT_PORT: z.coerce.number(),
//     SERVER_HOST: z.url(),
//     SERVER_PORT: z.coerce.number(),
//     HMAC_ALGORITHM: z.string().max(10),
// })

// const parsed = envSchema.safeParse(process.env)

// if (!parsed.success) {
//     throw new Error("Configuration download is failed.")
// }

// export const config = parsed.data;