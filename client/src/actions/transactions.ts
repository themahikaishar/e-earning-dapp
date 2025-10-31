"use server";

import { get_client } from "@/databases";
import { transactionsTable } from "@/databases/models";
import { drizzle } from "drizzle-orm/libsql";
import {eq, or} from "drizzle-orm"

export async function create_transaction_action(formData: FormData) {
  // database
   const client = await get_client();
   const db = drizzle({client});


  // create transaction
  await db.insert(transactionsTable).values({
    ty: formData.get("ty") as unknown as any,
    from: Number(formData.get("form")),
    to: Number(formData.get("to")),
    ammount: Number(formData.get("ammout")),
  });
}

export async function get_all_transactions_action(user_id: number) {
  // database 
  const client = await get_client();
  const db = drizzle({ client});

  // get transactions
  const transactions = await db.select().from(transactionsTable).where(or(eq(transactionsTable.to, user_id), eq(transactionsTable.from, user_id)));

  return transactions;
}