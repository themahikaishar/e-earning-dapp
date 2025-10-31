"use server";

import { get_client } from "@/databases";
import { levelsTable } from "@/databases/models";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";

export async function get_levels_action() {
  const user_id = 1;

  // database
  const client = await get_client();
  const db = drizzle({ client });

  // get all levels
  const levels = await db.select().from(levelsTable).where(eq(levelsTable.user_id, user_id));

  return levels;
}

export async function level_up_action(formData: FormData) {
  // database
  const client = await get_client();
  const db = drizzle({client});

  // level up 
  await db.insert(levelsTable).values({
    user_id: Number(formData.get("user_id")),
    level: formData.get("level") as string,
  });

  // reffering point
  const price = Number(formData.get("price"));

  
}