import { db } from '#lib/server/db';
import { spells } from '#lib/server/schema';

export const load = async () => {
  const rows = await db.select().from(spells).limit(5);
  console.log('DB check:', rows.length, 'rows');
  return { spells: rows };
};