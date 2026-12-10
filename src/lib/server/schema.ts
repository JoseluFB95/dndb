import { pgTable, foreignKey, integer, text, varchar, check } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const spells = pgTable("spells", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: 'spells_ID_seq', startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647 }),
	name: text("NAME").notNull(),
	lvl: integer("LVL").notNull(),
	school: integer("SCHOOL").notNull(),
	castingTime: text("CASTING_TIME").notNull(),
	rng: text("RNG").notNull(),
	verbal: integer("VERBAL").notNull(),
	somatic: integer("SOMATIC").notNull(),
	material: text("MATERIAL"),
	concentration: integer("CONCENTRATION").notNull(),
	duration: integer("DURATION").notNull(),
	effect: text("EFFECT").notNull(),
	upcast: integer("UPCAST").default(0).notNull(),
	upcastEffect: text("UPCAST_EFFECT"),
	phbPage: integer("PHB_PAGE").notNull(),
	ritual: integer("RITUAL").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.school],
			foreignColumns: [magicSchools.id],
			name: "spells_magic_schools_fk"
		}).onDelete("restrict"),
]);

export const magicSchools = pgTable("magic_schools", {
	id: integer("ID").primaryKey().notNull(),
	name: text("NAME").notNull(),
});

export const background = pgTable("background", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "background_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	bgName: varchar("bg_name").notNull(),
	giftId: integer("gift_id"),
	phbPage: varchar("phb_page"),
});

export const characteristics = pgTable("characteristics", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "characteristics_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text().notNull(),
});

export const dice = pgTable("dice", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "dice_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text().notNull(),
});

export const skills = pgTable("skills", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "skills_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text().notNull(),
	characteristicId: integer("characteristic_id"),
}, (table) => [
	foreignKey({
			columns: [table.characteristicId],
			foreignColumns: [characteristics.id],
			name: "skills_characteristic_id_fkey"
		}),
]);

export const characterCompetence = pgTable("character_competence", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_competence_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterId: integer("character_id").notNull(),
	skillId: integer("skill_id").notNull(),
	competence: integer().default(1).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterId],
			foreignColumns: [characters.id],
			name: "character_competence_character_id_fkey"
		}),
	foreignKey({
			columns: [table.skillId],
			foreignColumns: [skills.id],
			name: "character_competence_skill_id_fkey"
		}),
]);

export const characterSpecies = pgTable("character_species", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_species_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterId: integer("character_id").notNull(),
	speciesId: integer("species_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterId],
			foreignColumns: [characters.id],
			name: "character_species_character_id_fkey"
		}),
	foreignKey({
			columns: [table.speciesId],
			foreignColumns: [species.id],
			name: "character_species_species_id_fkey"
		}),
]);

export const classes = pgTable("classes", {
	id: integer().primaryKey().generatedByDefaultAsIdentity({ name: "classes_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text("NAME").notNull(),
	phbPage: integer("phb_page"),
	hitDieId: integer("hit_die_id"),
	mainClassId: integer("main_class_id"),
}, (table) => [
	foreignKey({
			columns: [table.hitDieId],
			foreignColumns: [dice.id],
			name: "classes_hit_die_id_fkey"
		}),
	foreignKey({
			columns: [table.mainClassId],
			foreignColumns: [table.id],
			name: "classes_main_class_id_fkey"
		}),
]);

export const featsSpells = pgTable("feats_spells", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "feats_spells_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	featId: integer("feat_id").notNull(),
	spellId: integer("spell_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.featId],
			foreignColumns: [feats.id],
			name: "feats_spells_feat_id_fkey"
		}).onDelete("restrict"),
	foreignKey({
			columns: [table.spellId],
			foreignColumns: [spells.id],
			name: "feats_spells_spell_id_fkey"
		}).onDelete("restrict"),
]);

export const characterCharacteristics = pgTable("character_characteristics", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_characteristics_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterId: integer("character_id").notNull(),
	characteristicId: integer("characteristic_id").notNull(),
	value: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterId],
			foreignColumns: [characters.id],
			name: "character_characteristics_character_id_fkey"
		}).onDelete("restrict"),
	foreignKey({
			columns: [table.characteristicId],
			foreignColumns: [characteristics.id],
			name: "character_characteristics_characteristic_id_fkey"
		}).onDelete("restrict"),
]);

export const species = pgTable("species", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "species_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text().notNull(),
	speciesType: text("species_type").default('Humanoide').notNull(),
	defaultSpeed: integer("default_speed").notNull(),
	maxSize: integer("max_size").notNull(),
	minSize: integer("min_size").notNull(),
	phbPage: integer("phb_page"),
});

export const charactersClasses = pgTable("characters_classes", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "characters_classes_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterId: integer("character_id").notNull(),
	classId: integer("class_id").notNull(),
	lvl: integer().default(1).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterId],
			foreignColumns: [characters.id],
			name: "characters_classes_character_id_fkey"
		}),
	foreignKey({
			columns: [table.classId],
			foreignColumns: [classes.id],
			name: "characters_classes_class_id_fkey"
		}),
]);

export const feats = pgTable("feats", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "feats_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	featName: text("feat_name").notNull(),
	classId: integer("class_id"),
	level: integer(),
	description: text().notNull(),
	phbPage: integer("phb_page"),
}, (table) => [
	foreignKey({
			columns: [table.classId],
			foreignColumns: [classes.id],
			name: "feats_class_id_fkey"
		}),
]);

export const characterFeats = pgTable("character_feats", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_feats_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterId: integer("character_id").notNull(),
	featId: integer("feat_id").notNull(),
	specificInfo: text("specific_info"),
	characteristicId: integer("characteristic_id"),
}, (table) => [
	foreignKey({
			columns: [table.characterId],
			foreignColumns: [characters.id],
			name: "character_feats_character_id_fkey"
		}),
	foreignKey({
			columns: [table.featId],
			foreignColumns: [feats.id],
			name: "character_feats_feat_id_fkey"
		}),
	foreignKey({
			columns: [table.characteristicId],
			foreignColumns: [characteristics.id],
			name: "character_feats_characteristic_id_fkey"
		}),
]);

export const characterFeatSpells = pgTable("character_feat_spells", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_feat_spells_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterFeatId: integer("character_feat_id").notNull(),
	spellId: integer("spell_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterFeatId],
			foreignColumns: [characterFeats.id],
			name: "character_feat_spells_character_feat_id_fkey"
		}),
	foreignKey({
			columns: [table.spellId],
			foreignColumns: [spells.id],
			name: "character_feat_spells_spell_id_fkey"
		}),
]);

export const featSpellSlots = pgTable("feat_spell_slots", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "class_spell_slots_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	featId: integer("feat_id").notNull(),
	classLevel: integer("class_level").notNull(),
	spellLevel: integer("spell_level").notNull(),
	slots: integer().default(0).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.featId],
			foreignColumns: [feats.id],
			name: "feat_spell_slots_feats_fk"
		}).onDelete("restrict"),
	check("class_spell_slots_class_level_check", sql`(class_level >= 1) AND (class_level <= 20)`),
	check("class_spell_slots_spell_level_check", sql`(spell_level >= 0) AND (spell_level <= 9)`),
]);

export const featureOptions = pgTable("feature_options", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "feature_options_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	featureId: integer("feature_id").notNull(),
	classLevelReq: integer("class_level_req"),
	description: text().notNull(),
	name: text().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.featureId],
			foreignColumns: [feats.id],
			name: "feature_options_feature_id_fkey"
		}).onDelete("restrict"),
]);

export const characters = pgTable("characters", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "characters_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	name: text().notNull(),
	backgroundId: integer("background_id"),
	exp: integer().default(0).notNull(),
	maxHp: integer("max_hp").notNull(),
	strength: integer().default(10).notNull(),
	dexterity: integer().default(10).notNull(),
	constitution: integer().default(10).notNull(),
	intelligence: integer().default(10).notNull(),
	wisdom: integer().default(10).notNull(),
	charisma: integer().default(10).notNull(),
	competenceBonus: integer("competence_bonus").default(0).notNull(),
	speed: integer().notNull(),
	size: integer().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.backgroundId],
			foreignColumns: [background.id],
			name: "characters_background_id_fkey"
		}),
]);

export const characterFeatsOptions = pgTable("character_feats_options", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ name: "character_feats_options_id_seq", startWith: 1, increment: 1, minValue: 1, maxValue: 2147483647, cache: 1 }),
	characterFeatId: integer("character_feat_id").notNull(),
	featureOptionId: integer("feature_option_id").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.characterFeatId],
			foreignColumns: [characterFeats.id],
			name: "character_feats_options_character_feat_id_fkey"
		}),
	foreignKey({
			columns: [table.featureOptionId],
			foreignColumns: [featureOptions.id],
			name: "character_feats_options_feature_option_id_fkey"
		}),
]);
