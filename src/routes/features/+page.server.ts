import { db } from '#lib/server/db';
import { feats } from '#lib/server/schema';
import { DATABASE_URL } from '$app/env/private';

export const load = async () => {
  const fullList = await db.select().from(feats).orderBy(feats.featName);
  return { fullList };
};