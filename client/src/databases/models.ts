import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  img: text(),
  wallet_address: text().notNull(),
  created_at: text('timestamp')
    .notNull()
    .default(sql`(current_timestamp)`),
});

export const reffersTable = sqliteTable("reffers", {
  from: integer("author_id").references(() => usersTable.id),
  to: integer("author_id").references(() => usersTable.id)
});

export const walletTable = sqliteTable("wallets", {
  id: integer().primaryKey({ autoIncrement: true }),
  balance: integer(),
  point: integer(),
  user_id: integer(),
});

export const transactionsTable = sqliteTable("transactions", {
  id: integer().primaryKey({ autoIncrement: true }),
  ty: text({ enum: ["active", "inactive"] }),
  from: integer().notNull(),
  to: integer().notNull(),
  ammout: integer().notNull(),
  created_at: text().notNull(),
})

export const tasksTable = sqliteTable("tasks", {
  id: integer().primaryKey({ autoIncrement: true }),
  ty: text({ enum: ["active", "inactive"] }),
  name: text().notNull(),
  href: text().notNull(),
  pointeger: integer().notNull(),
  created_at: text().notNull(),
})

export const completedTasksTable = sqliteTable("completed-tasks", {
  id: integer().primaryKey({ autoIncrement: true }),
  task_id: integer(),
  user_id: integer(),
  created_at: text(),
})

export const miningsTable = sqliteTable("minings", {
  id: integer().primaryKey({ autoIncrement: true }),
  user_id: integer(),
  created_at: text(),
})