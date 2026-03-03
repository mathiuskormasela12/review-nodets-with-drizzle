import process from "process";
import mysql from "mysql2/promise";
import {drizzle} from "drizzle-orm/mysql2";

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