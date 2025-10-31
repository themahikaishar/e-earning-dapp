"use server";

import { get_client } from "@/databases";
import { miningsTable } from "@/databases/models";
import { drizzle } from "drizzle-orm/libsql";
import {eq} from "drizzle-orm"

export async function start_mining_action() {
  const user_id = 1;

  // database
   const client = await get_client();
   const db = drizzle({client});


  // delete if previously mining started
  try {
    await db.delete(miningsTable).where(eq(miningsTable.user_id, user_id));

    // TODO: add point
  } catch {
    console.log("failed mining exits")
  }

  // create mining
  const mining = await db.insert(miningsTable).values({
    user_id
  });
}

export async function get_mining_action() {
  const user_id = 1;

  // database
  const client = await get_client();
  const db = drizzle({client});

  // get mining
  const mining = await db.select().from(miningsTable).where(eq(miningsTable.user_id, user_id));

  return { started: !!mining, data: mining[0] };
}