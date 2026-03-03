import process from "process";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import {drizzle} from "drizzle-orm/mysql2";

dotenv.config({path: process.argv?.[2] === "production" ? ".env.production" : ".env"});

console.log({
  host: process.env.DATABASE_HOST!,
  user: process.env.DATABASE_USER!,
  password: process.env.DATABASE_PASSWORD!,
  port: Number(process.env.DATABASE_PORT!),
  database: process.env.DATABASE_NAME!,
});

const client = mysql.createPool({
  host: process.env.DATABASE_HOST!,
  user: process.env.DATABASE_USER!,
  password: process.env.DATABASE_PASSWORD!,
  port: Number(process.env.DATABASE_PORT!),
  database: process.env.DATABASE_NAME!,
});

export default drizzle({client});