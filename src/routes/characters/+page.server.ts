import { db } from '#lib/server/db';
import { characters } from '#lib/server/schema';

export const load = async () => {
  return { characters: await db.select().from(characters).orderBy(characters.name) };
};