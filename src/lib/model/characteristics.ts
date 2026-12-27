import { db } from '#lib/server/db.ts';
import { characterCharacteristics, characterCompetence, skills, characteristics } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import type { RawSkill, FullCharacteristic } from '#lib/model/interfaces.ts'

export async function getRawSkills(characterId:number){
    return db
        .select({
            skillId: skills.id,
            skillName: skills.name,
            characteristicId: characteristics.id,
            characteristicName: characteristics.name,
            charValue: characterCharacteristics.value,
            competence: characterCompetence.competence
        })
        .from(skills)
        .innerJoin(characteristics, eq(skills.characteristicId, characteristics.id))
        .innerJoin(characterCharacteristics, eq(characteristics.id, characterCharacteristics.characteristicId))
        .leftJoin(characterCompetence, and(
            eq(characterCompetence.skillId, skills.id),
            eq(characterCompetence.characterId, characterCharacteristics.characterId)
        ))
        .where(eq(characterCharacteristics.characterId, characterId))
        .orderBy(characteristics.id);

}

export function processCharacteristics(rawSkills:RawSkill[]):FullCharacteristic[]{
    return rawSkills.reduce<FullCharacteristic[]>((acc:FullCharacteristic[], item:RawSkill) => {
        let characteristic = acc.find((entry:FullCharacteristic) => entry.id === item.characteristicId);

        if (!characteristic) {
            characteristic = {
                id: item.characteristicId,
                name: item.characteristicName,
                value: item.charValue,
                skills: [],
            };
            acc.push(characteristic);
        }

        characteristic.skills.push({
            id: item.skillId,
            name: item.skillName,
            competence: item.competence,
        });

        return acc;
    }, []);
}