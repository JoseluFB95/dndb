import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, classes, featureOptions, featsSpells, spells, featSpellSlots } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type FeatCore, type FeatureOption, type SpellLevel, type RawSpellSlot, type LevelSpellSlots} from '#lib/model/interfaces.ts';
import { getFeatureSpells, groupSpellsByLevel } from '#lib/model/spells.ts';
import { getFeatureSpellSlots, groupSpellSlotsByLevel } from '#lib/model/spellslots.ts';

export const load = async ({ params }) => {

  const id:number = Number(params.id);

  console.log(id);

  const [feat] = await db
  .select({
    featId: feats.id,
    featName: feats.featName,
    classId: feats.classId,
    className: classes.name,
    level: feats.level,
    description: feats.description,
    phbPage: feats.phbPage
  })
  .from(feats)
  .leftJoin(classes, eq(feats.classId, classes.id))
  .where(eq(feats.id, id));
  if (!feat) error(404, 'Feat not found');

  const featInfo = await db
  .select()
  .from(feats)
  .leftJoin(classes, eq(feats.classId, classes.id))
  .leftJoin(featureOptions, eq(featureOptions.featureId, feats.id))
  .leftJoin(featsSpells, eq(featsSpells.featId, feats.id))
  .leftJoin(spells, eq(featsSpells.spellId, spells.id))
  .where(eq(feats.id, id));

  let featureOptionSection:FeatureOption[] | null = [];
  featInfo.forEach((featData:any) => {
    const fOptions:FeatureOption = featData.feature_options;
    if (fOptions && featureOptionSection) featureOptionSection.push(fOptions);
  })

  if(featureOptionSection.length == 0) featureOptionSection = null;

  const rawSpellSlots:RawSpellSlot[] = await db
  .select({
    id: featSpellSlots.id,
    featId: featSpellSlots.featId,
    classLevel: featSpellSlots.classLevel,
    spellLevel: featSpellSlots.spellLevel,
    slots: featSpellSlots.slots
  })
  .from(featSpellSlots)
  .innerJoin(feats, eq(feats.id, featSpellSlots.featId))
  .where(eq(feats.id, id))
  .orderBy(featSpellSlots.classLevel, featSpellSlots.spellLevel);

  const featureSpellSlots:LevelSpellSlots[] | null = groupSpellSlotsByLevel(await getFeatureSpellSlots(id));

  console.log(featureSpellSlots);

  const featureSpells:SpellLevel[] | null = groupSpellsByLevel(await getFeatureSpells(id));

  console.log(featureSpells);

  return { feat, featInfo, featureOptionSection, featureSpellSlots, featureSpells};
};