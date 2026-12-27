import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { characters, charactersClasses, spells, characterCharacteristics, characterCompetence, skills, characteristics, feats, characterFeats, characterFeatSpells, featSpellSlots, featureOptions, characterFeatsOptions, classes } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import type { RawSkill, FullCharacteristic, LevelSpellSlots, SpellLevel } from '#lib/model/interfaces.ts'
import { getCharacterFeatures } from '#lib/model/features.js';
import { getRawSkills, processCharacteristics } from '#lib/model/characteristics.js';
import { getCharacterSpellSlots, groupSpellSlotsByLevel } from '#lib/model/spellslots.ts';
import { groupSpellsByLevel, getCharacterSpells } from '#lib/model/spells.ts';


export const load = async ({ params }) => {

    const id:number = Number(params.id);

    const [character] = await db.select().from(characters).where(eq(characters.id, id));
    if (!character) error(404, 'Character not found');

    console.log(character);

    /* Characteristics + skills section --> I see potential to move all this to independent functions. */

    const characteristicSection:FullCharacteristic[] = processCharacteristics(await getRawSkills(id));
    const characterFeatures = await getCharacterFeatures(id);
    const characterSpellSlots:LevelSpellSlots[] | null = groupSpellSlotsByLevel(await getCharacterSpellSlots(id));
    const characterSpells:SpellLevel[] | null = groupSpellsByLevel(await getCharacterSpells(id));

    console.log(characterSpells);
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

    return { character, characteristicSection, characterFeatures, characterSpellSlots, characterSpells }; // , charClasses, known, learnable: learnable.rows };
};