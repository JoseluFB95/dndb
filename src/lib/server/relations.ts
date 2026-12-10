import { relations } from "drizzle-orm/relations";
import { magicSchools, spells, characteristics, skills, characters, characterCompetence, characterSpecies, species, dice, classes, feats, featsSpells, characterCharacteristics, charactersClasses, characterFeats, characterFeatSpells, featSpellSlots, featureOptions, background, characterFeatsOptions } from "./schema";

export const spellsRelations = relations(spells, ({one, many}) => ({
	magicSchool: one(magicSchools, {
		fields: [spells.school],
		references: [magicSchools.id]
	}),
	featsSpells: many(featsSpells),
	characterFeatSpells: many(characterFeatSpells),
}));

export const magicSchoolsRelations = relations(magicSchools, ({many}) => ({
	spells: many(spells),
}));

export const skillsRelations = relations(skills, ({one, many}) => ({
	characteristic: one(characteristics, {
		fields: [skills.characteristicId],
		references: [characteristics.id]
	}),
	characterCompetences: many(characterCompetence),
}));

export const characteristicsRelations = relations(characteristics, ({many}) => ({
	skills: many(skills),
	characterCharacteristics: many(characterCharacteristics),
	characterFeats: many(characterFeats),
}));

export const characterCompetenceRelations = relations(characterCompetence, ({one}) => ({
	character: one(characters, {
		fields: [characterCompetence.characterId],
		references: [characters.id]
	}),
	skill: one(skills, {
		fields: [characterCompetence.skillId],
		references: [skills.id]
	}),
}));

export const charactersRelations = relations(characters, ({one, many}) => ({
	characterCompetences: many(characterCompetence),
	characterSpecies: many(characterSpecies),
	characterCharacteristics: many(characterCharacteristics),
	charactersClasses: many(charactersClasses),
	characterFeats: many(characterFeats),
	background: one(background, {
		fields: [characters.backgroundId],
		references: [background.id]
	}),
}));

export const characterSpeciesRelations = relations(characterSpecies, ({one}) => ({
	character: one(characters, {
		fields: [characterSpecies.characterId],
		references: [characters.id]
	}),
	species: one(species, {
		fields: [characterSpecies.speciesId],
		references: [species.id]
	}),
}));

export const speciesRelations = relations(species, ({many}) => ({
	characterSpecies: many(characterSpecies),
}));

export const classesRelations = relations(classes, ({one, many}) => ({
	die: one(dice, {
		fields: [classes.hitDieId],
		references: [dice.id]
	}),
	class: one(classes, {
		fields: [classes.mainClassId],
		references: [classes.id],
		relationName: "classes_mainClassId_classes_id"
	}),
	classes: many(classes, {
		relationName: "classes_mainClassId_classes_id"
	}),
	charactersClasses: many(charactersClasses),
	feats: many(feats),
}));

export const diceRelations = relations(dice, ({many}) => ({
	classes: many(classes),
}));

export const featsSpellsRelations = relations(featsSpells, ({one}) => ({
	feat: one(feats, {
		fields: [featsSpells.featId],
		references: [feats.id]
	}),
	spell: one(spells, {
		fields: [featsSpells.spellId],
		references: [spells.id]
	}),
}));

export const featsRelations = relations(feats, ({one, many}) => ({
	featsSpells: many(featsSpells),
	class: one(classes, {
		fields: [feats.classId],
		references: [classes.id]
	}),
	characterFeats: many(characterFeats),
	featSpellSlots: many(featSpellSlots),
	featureOptions: many(featureOptions),
}));

export const characterCharacteristicsRelations = relations(characterCharacteristics, ({one}) => ({
	character: one(characters, {
		fields: [characterCharacteristics.characterId],
		references: [characters.id]
	}),
	characteristic: one(characteristics, {
		fields: [characterCharacteristics.characteristicId],
		references: [characteristics.id]
	}),
}));

export const charactersClassesRelations = relations(charactersClasses, ({one}) => ({
	character: one(characters, {
		fields: [charactersClasses.characterId],
		references: [characters.id]
	}),
	class: one(classes, {
		fields: [charactersClasses.classId],
		references: [classes.id]
	}),
}));

export const characterFeatsRelations = relations(characterFeats, ({one, many}) => ({
	character: one(characters, {
		fields: [characterFeats.characterId],
		references: [characters.id]
	}),
	feat: one(feats, {
		fields: [characterFeats.featId],
		references: [feats.id]
	}),
	characteristic: one(characteristics, {
		fields: [characterFeats.characteristicId],
		references: [characteristics.id]
	}),
	characterFeatSpells: many(characterFeatSpells),
	characterFeatsOptions: many(characterFeatsOptions),
}));

export const characterFeatSpellsRelations = relations(characterFeatSpells, ({one}) => ({
	characterFeat: one(characterFeats, {
		fields: [characterFeatSpells.characterFeatId],
		references: [characterFeats.id]
	}),
	spell: one(spells, {
		fields: [characterFeatSpells.spellId],
		references: [spells.id]
	}),
}));

export const featSpellSlotsRelations = relations(featSpellSlots, ({one}) => ({
	feat: one(feats, {
		fields: [featSpellSlots.featId],
		references: [feats.id]
	}),
}));

export const featureOptionsRelations = relations(featureOptions, ({one, many}) => ({
	feat: one(feats, {
		fields: [featureOptions.featureId],
		references: [feats.id]
	}),
	characterFeatsOptions: many(characterFeatsOptions),
}));

export const backgroundRelations = relations(background, ({many}) => ({
	characters: many(characters),
}));

export const characterFeatsOptionsRelations = relations(characterFeatsOptions, ({one}) => ({
	characterFeat: one(characterFeats, {
		fields: [characterFeatsOptions.characterFeatId],
		references: [characterFeats.id]
	}),
	featureOption: one(featureOptions, {
		fields: [characterFeatsOptions.featureOptionId],
		references: [featureOptions.id]
	}),
}));