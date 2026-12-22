import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, classes, featureOptions, featsSpells, spells, featSpellSlots, magicSchools, characterFeatSpells, characterFeats } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type FeatCore, type FeatureOption, type Spell, type SpellSlot} from '#lib/model/interfaces.ts';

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
    phbPage: spells.phbPage
  })
  .from(spells)
  .innerJoin(magicSchools, eq(magicSchools.id, spells.school))
  .orderBy(spells.lvl, spells.phbPage);
};

export async function featureSpells(featureId:number):Promise<Spell[]> {
    const fS = await getSpells()
    .innerJoin(featsSpells, eq(featsSpells.spellId, spells.id))
    .innerJoin(feats, eq(feats.id, featsSpells.featId))
    .where(eq(feats.id, featureId));

    return fS;
}

export async function characterFeatureSpells(characterFeatId:number):Promise<Spell[]> {
    const cFS = await getSpells()
    .innerJoin(characterFeatSpells, eq(characterFeatSpells.spellId, spells.id))
    .innerJoin(characterFeats, eq(characterFeats.id, characterFeatSpells.characterFeatId))
    .where(eq(characterFeatSpells.characterFeatId, characterFeatId));

    return cFS;
}