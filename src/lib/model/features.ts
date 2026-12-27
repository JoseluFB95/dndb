import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, classes, featureOptions, characterFeats, characteristics, characters, characterFeatsOptions } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type FeatCore } from '#lib/model/interfaces.ts';

export function getFeatures(){
    return db
    .select({
        featId: feats.id,
        featName: feats.featName,
        classId: feats.classId,
        className: classes.name,
        featLevel: feats.level,
        description: feats.description,
        featPHBPage: feats.phbPage
    })
    .from(feats)
    .leftJoin(classes, eq(feats.classId, classes.id));
}

export async function getFeatureCore(featureId:number):Promise<FeatCore[]> {
    return await getFeatures()
    .where(eq(feats.id, featureId));
}

export async function getCharacterFeatures(characterId:number) {
    /* TODO: normalize and integrate with FeatCores/similar */
    const rawFeatures = await db
        .select({
            featId: feats.id,
            featExtraInfo: characterFeats.specificInfo,
            characteristicId: characteristics.id,
            characteristicName: characteristics.name,
            featName: feats.featName,
            featLevel: feats.level,
            description: feats.description,
            classId: classes.id,
            className: classes.name,
            featPHBPage: feats.phbPage,
            featureOptionId: featureOptions.id,
            featureOptionName: featureOptions.name,
            featureOptionDescription: featureOptions.description
        })
        .from(characters)
        .innerJoin(characterFeats, eq(characters.id, characterFeats.characterId))
        .innerJoin(feats, eq(feats.id, characterFeats.featId))
        .leftJoin(classes, eq(classes.id, feats.classId))
        .leftJoin(characteristics, eq(characteristics.id, characterFeats.characteristicId))
        .leftJoin(characterFeatsOptions, eq(characterFeatsOptions.characterFeatId, characterFeats.id))
        .leftJoin(featureOptions, eq(featureOptions.id, characterFeatsOptions.featureOptionId))
        .where(eq(characters.id, characterId))
        .orderBy(desc(classes.id), feats.level, feats.phbPage, feats.featName);
    
    const characterFeatures = rawFeatures.reduce((acc:any, item) => {
        let feature:any = acc.find((entry:any) => entry.featId == item.featId);

        if (!feature) {
            feature = {
                featId: item.featId,
                featExtraInfo: item.featExtraInfo,
                characteristicId: item.characteristicId,
                characteristicName: item.characteristicName,
                featName: item.featName,
                featLevel: item.featLevel,
                description: item.description,
                classId: item.classId,
                className: item.className,
                featPHBPage: item.featPHBPage
            };
            acc.push(feature);
        }
        if(item.featureOptionId && item.featureOptionDescription && item.featureOptionName)
        {
            if (!feature.featureOptions) feature.featureOptions = [];
            console.log(item.featureOptionId);
            console.log(item.featureOptionName);
            console.log(item.featureOptionDescription);

            feature.featureOptions.push({
                id: item.featureOptionId,
                name: item.featureOptionName,
                description: item.featureOptionDescription,
            });
        }
        return acc;
    }, []);

    return characterFeatures;
}