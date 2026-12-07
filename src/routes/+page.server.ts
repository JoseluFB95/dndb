import { db } from '#lib/server/db';
import { spells } from '#lib/server/schema';
import { DATABASE_URL } from '$app/env/private';

export const load = async () => {
  console.log(DATABASE_URL);
  const rows = await db.select().from(spells);
  console.log('DB check:', rows.length, 'rows');
  console.log (rows);
  return { spells: rows };
};