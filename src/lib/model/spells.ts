import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, featsSpells, spells, magicSchools, characterFeatSpells, characterFeats, characters } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type Spell, type SpellLevel} from '#lib/model/interfaces.ts';

export function getSpells(){
  return db
  .select({
    id: spells.id,
    name: spells.name,
    level: spells.lvl,
    school: magicSchools.name,
    casting: spells.castingTime,
    ritual: spells.ritual,
    range: spells.rng,
    verbal: spells.verbal,
    somatic: spells.somatic,
    material: spells.material,
    concentration: spells.concentration,
    duration: spells.duration,
    effect: spells.effect,
    upcast: spells.upcastEffect,
    phbPage: spells.phbPage,
    featName: feats.featName
  })
  .from(spells)
  .innerJoin(magicSchools, eq(magicSchools.id, spells.school))
  .orderBy(spells.lvl, feats.featName, spells.phbPage);
};

export async function getFeatureSpells(featureId:number):Promise<Spell[]> {
    const fS = await getSpells()
    .innerJoin(featsSpells, eq(featsSpells.spellId, spells.id))
    .innerJoin(feats, eq(feats.id, featsSpells.featId))
    .where(eq(feats.id, featureId));

    return fS;
}

export async function getCharacterSpells(characterId:number):Promise<Spell[]> {
    const cFS = await getSpells()
    .innerJoin(characterFeatSpells, eq(characterFeatSpells.spellId, spells.id))
    .innerJoin(characterFeats, eq(characterFeats.id, characterFeatSpells.characterFeatId))
    .innerJoin(feats, eq(feats.id, characterFeats.featId))
    .innerJoin(characters, eq(characters.id, characterFeats.characterId))
    .where(eq(characters.id, characterId));

    return cFS;
}

export function groupSpellsByLevel(spells:Spell[]):SpellLevel[] | null {
  if (spells.length == 0) return null;
  else {
    const spellsByLevel = spells.reduce<SpellLevel[]>((acc:SpellLevel[], item:Spell) => {
      let spellLevel = acc.find((entry:SpellLevel) => entry.spellLevel === item.level);
  
      if (!spellLevel) {
          spellLevel = {
              spellLevel: item.level,
              spells: [],
          };
          acc.push(spellLevel);
      }
  
      spellLevel.spells.push(item);
  
      return acc;
    }, []);
    return spellsByLevel;
  }
}