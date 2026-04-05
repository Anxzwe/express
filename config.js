import { config } from "dotenv";

config();

export const PORT = process.env.PORT || 3001
export const MONGODB_URI = process.env.MONGODB_URI
export const DATABASE_NAME = process.env.DATABASE_NAME
export const SECRET = process.env.SECRET