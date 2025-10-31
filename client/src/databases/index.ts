import 'dotenv/config';
import { createClient } from '@libsql/client';

export async function get_client() {
  const client = createClient({ url: process.env.DB_FILE_NAME! });
  return client
}