import {mysqlTable, int, varchar, timestamp, date} from "drizzle-orm/mysql-core";

export const usersTable = mysqlTable("users", {
  id: int().primaryKey().autoincrement(),
  first_name: varchar({length: 100}).notNull(),
  last_name: varchar({length: 100}),
  dob: date().notNull(),
  email: varchar({length: 100}).unique().notNull(),
  created_at: timestamp().defaultNow(),
  updated_at: timestamp().onUpdateNow()
});