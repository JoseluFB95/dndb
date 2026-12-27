export interface FeatCore {
  featId: number;
  featName: string;
  classId: number | null;
  className: string | null;
  featLevel: number | null;
  description: string;
  featPHBPage: number | null;
  featureOptions?: FeatureOption[] | null;
}

export interface FeatureOption {
  id: number;
  name: string;
  description: string;
  classLevelReq: number | null;
  featureId: number;
}

export interface SpellLevel{
  spellLevel: number;
  spells: Spell[];
}

export interface Spell {
  id: number;
  name: string;
  level: number;
  school: string | null;
  casting: string;
  ritual: number;
  range: string;
  verbal: number;
  somatic: number;
  material: string | null;
  concentration: number;
  duration: number;
  effect: string;
  upcast: string | null;
  phbPage: number | null;
  featName: string | null;
}

export interface RawSkill {
  skillId: number;
  skillName: string;
  characteristicId: number;
  characteristicName: string;
  charValue: number;
  competence: number | null;
}

export interface CleanSkill {
  id: number;
  name: string;
  competence: number | null;
}

export interface FullCharacteristic {
  id: number;
  name: string;
  value: number;
  skills: CleanSkill[];
}

export interface RawSpellSlot {
  id: number;
  featId: number;
  classLevel: number;
  spellLevel: number;
  slots: number;
}

export interface SpellSlot {
  spellLevel: number;
  slots: number;
}

export interface LevelSpellSlots {
  classLevel: number;
  spellSlots: SpellSlot[];
}