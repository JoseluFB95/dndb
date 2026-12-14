export interface FeatCore {
  featId: number;
  featName: string;
  classId: number | null;
  className: number | null;
  level: number | null;
  description: string;
  phbPage: number;
}

export interface FeatureOption {
  id: number;
  name: string;
  description: string;
  classLvlReq: number | null;
  featureId: number;
}

export interface Spell {
  id: number;
  name: string;
  level: number;
  school: string | null;
  casting: string;
  ritual: number;
  range: string;
  castingComponents: string;
  concentration: number;
  duration: string;
  effect: string;
  upcast: string;
  phbPage: number | null;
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