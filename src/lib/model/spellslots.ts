import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { characterFeats, charactersClasses, feats, featSpellSlots } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type RawSpellSlot, type LevelSpellSlots} from '#lib/model/interfaces.ts';

export function getSpellSlots(){
    return db
    .select({
        id: featSpellSlots.id,
        featId: featSpellSlots.featId,
        classLevel: featSpellSlots.classLevel,
        spellLevel: featSpellSlots.spellLevel,
        slots: featSpellSlots.slots
    })
    .from(featSpellSlots)
    .orderBy(featSpellSlots.classLevel, featSpellSlots.spellLevel);
}

export async function getFeatureSpellSlots(featureId:number):Promise<RawSpellSlot[]> {
    const fS = await getSpellSlots()
    .innerJoin(feats, eq(feats.id, featSpellSlots.featId))
    .where(eq(feats.id, featureId));

    return fS;
}

export function groupSpellSlotsByLevel(spellSlots:RawSpellSlot[]):LevelSpellSlots[] | null {
  if (spellSlots.length == 0) return null;
  else {
    const spellSlotsByLevel = spellSlots.reduce<LevelSpellSlots[]>((acc:LevelSpellSlots[], item:RawSpellSlot) => {
      let spellSlotLevel = acc.find((entry:LevelSpellSlots) => entry.classLevel === item.classLevel);
  
      if (!spellSlotLevel) {
          spellSlotLevel = {
              classLevel: item.classLevel,
              spellSlots: [],
          };
          acc.push(spellSlotLevel);
      }
  
      spellSlotLevel.spellSlots.push({
        spellLevel: item.spellLevel,
        slots: item.slots
      });
  
      return acc;
    }, []);
    return spellSlotsByLevel;
  }
}


/* DANGER: This partially assumes only one feat confers
 spell slots. To be either confirmed or better implemented.*/
export async function getCharacterSpellSlots(characterId: number):Promise<RawSpellSlot[]> {
  const cSS = await getSpellSlots()
  .innerJoin(feats, eq(feats.id, featSpellSlots.featId))
  .innerJoin(characterFeats, eq(characterFeats.featId, feats.id))
  .innerJoin(charactersClasses, eq(charactersClasses.characterId, characterFeats.characterId))
  .where(and(
    eq(characterFeats.characterId, characterId),
    eq(featSpellSlots.classLevel, charactersClasses.lvl)
  ));

  return cSS;
}