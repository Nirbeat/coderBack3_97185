import { config } from "dotenv"

config();

export const env = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    COOKIES_SECRET: process.env.COOKIES_SECRET,
    SESSIONS_SECRET: process.env.SESSIONS_SECRET
}