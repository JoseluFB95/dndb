import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, classes, featureOptions, featsSpells, spells } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type FeatCore, type FeatureOption, type Spell} from '#lib/model/interfaces.ts';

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

  return { feat, featInfo, featureOptionSection};
};