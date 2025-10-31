"use server";

import { get_client } from "@/databases";
import { walletTable } from "@/databases/models";
import { drizzle } from "drizzle-orm/libsql";
import {eq} from "drizzle-orm"

export async function get_wallet_action() {
  const user_id = 1;

  // database
   const client = await get_client();
   const db = drizzle({client});

  //  get wallet
  const wallet = await db.select().from(walletTable).where(eq(walletTable.user_id, user_id));

  return wallet[0];
}