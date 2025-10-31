"use server";

import { get_client } from "@/databases";
import { usersTable } from "@/databases/models";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";

export async function get_user_action(user_id: number) {
  // database
  const client = await get_client();
  const db = drizzle({ client });

  // get user
  const user = await db.select().from(usersTable).where(eq(usersTable.id, user_id));

  return user[0];
}