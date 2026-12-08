import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db';
import { characters, characterClasses, spellClasses, spells, classSpellSlots, characterCharacteristics, characterCompetence, skills, characteristics } from '#lib/server/schema';
import { and, eq, sql } from 'drizzle-orm';

import { abilityModifier, modStr } from '#lib/dnd/mechanics.ts';


// Type declarations --> I see potential to move this to global functions.

interface RawSkill {
    skillId: number;
    skillName: string;
    characteristicId: number;
    characteristicName: string;
    charValue: number;
    competence: number | null;
}

interface CleanSkill {
    id: number;
    name: string;
    competence: number | null;
}

interface Characteristic {
    id: number;
    name: string;
    value: number;
    skills: CleanSkill[];
}



export const load = async ({ params }) => {

    const id:number = Number(params.id);

    const [character] = await db.select().from(characters).where(eq(characters.id, id));
    if (!character) error(404, 'Character not found');

    console.log(character);

    /* Characteristics + skills section --> I see potential to move all this to independent functions. */

    let rawSkills = await db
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
        .where(eq(characterCharacteristics.characterId, id));

    const characteristicSection = rawSkills.reduce<Characteristic[]>((acc:Characteristic[], item:RawSkill) => {
        let characteristic = acc.find((entry:Characteristic) => entry.id === item.characteristicId);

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

    console.log(characteristicSection);
    
    /*
    const charCharacteristicsSkills = await db.execute(sql`
        SELECT * 
        FROM skills sk
        INNER JOIN characteristics ch ON sk.characteristic_id = ch.id
        INNER JOIN character_characteristics cc ON cc.characteristic_id = ch.id
        LEFT JOIN character_competence co ON co.skill_id = sk.id
        WHERE cc.character_id = ${id}
    `);
    */

    /*

    // classes and levels of this character
    const charClasses = await db
        .select({ classId: characterClasses.classId, name: characterClasses.className ?? classes.name, level: characterClasses.level })
        .from(characterClasses)
        .innerJoin(classes, eq(classes.id, characterClasses.classId))
        .where(eq(characterClasses.characterId, id));

    // spells already on the sheet
    const known = await db
        .select()
        .from(spells)
        .innerJoin(characterSpells, eq(characterSpells.spellId, spells.id))
        .where(eq(characterSpells.characterId, id));

    // learnable: on one of my class lists AND level ≤ max spell level I can cast
    const learnable = await db.execute(sql`
        SELECT DISTINCT s.*
        FROM spells s
        JOIN spell_classes sc ON sc.spell_id = s.id
        JOIN character_classes cc ON cc.class_id = sc.class_id
        WHERE cc.character_id = ${id}
          AND s."LVL" <= (
            SELECT MAX(css.spell_level)
            FROM class_spell_slots css
            WHERE css.class_id = cc.class_id
              AND css.class_level <= cc.class_level
          )
        ORDER BY s."LVL", s."NAME"
    `);

    */

    return { character, characteristicSection }; // , charClasses, known, learnable: learnable.rows };
};