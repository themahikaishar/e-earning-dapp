"use server";

import { eq } from 'drizzle-orm';
import { drizzle } from "drizzle-orm/libsql";
import {cookies} from "next/headers";
import { get_client } from "@/databases";
import { reffersTable, usersTable, walletTable } from "@/databases/models";
import { AUTH_TOKEN } from "@/constances";
import { generate_token } from "@/libs/token";
import { redirect } from "next/navigation";


export async function signup_action(formData: FormData) {
  const payload: typeof usersTable.$inferInsert = {
    name: formData.get("name") as string,
    wallet_address: formData.get("wallet_address") as string,
  }

  const reffered_code = Number(formData.get("reffer_coder")) || 1;


  const client = await get_client();
  const db = drizzle({client});
  
  // user create
  const user = await db.insert(usersTable).values(payload);
  const user_id = user.lastInsertRowid!;

  // referring
  await db.insert(reffersTable).values({
    from: reffered_code,
    to: user_id as unknown as number
  });

  // create wallet
  await db.insert(walletTable).values({
    balance: 0,
    point: 0,
    user_id: user_id as unknown as number
  })

  // generate token
  const token = await generate_token({
    username: payload.name,
    user_id: user_id as unknown as number
  });

  // set cookies
  const cookie = await cookies();
  cookie.set(AUTH_TOKEN, token);

  redirect("/");
}


export async function login_action(formData: FormData) {
  const wallet_address = formData.get("wallet_address") as string;

  // db
  const client = await get_client();
  const db = drizzle({client});
  
  // get user
  const user = await db.select().from(usersTable).where(eq(usersTable.wallet_address, wallet_address));

  // generate token
  const token = await generate_token({
    username: user[0].name,
    user_id: user[0].id as unknown as number
  });

  // set cookies
  const cookie = await cookies();
  cookie.set(AUTH_TOKEN, token);

  redirect("/");
}