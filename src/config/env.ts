import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]),
    PORT: z.coerce.number().int().min(1),
    DATABASE_URL: z.string().min(1),
    GROQ_API_KEY: z.string().min(1),
    GROQ_MODEL: z.string().min(1),
})

const parseEnv = envSchema.safeParse(process.env)

if(!parseEnv.success){
    throw new Error("Falta implementação de variáveis")
}

export const env = parseEnv.data;