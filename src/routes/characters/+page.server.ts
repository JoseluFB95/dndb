import { db } from '#lib/server/db.ts';
import { characters } from '#lib/server/schema.ts';

export const load = async () => {
  return { characters: await db.select().from(characters).orderBy(characters.name) };
};