import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { feats, classes, featureOptions, featsSpells, spells } from '#lib/server/schema.ts';
import { and, eq, sql, asc, desc } from 'drizzle-orm';

import { type FeatCore, type FeatureOption, type Spell} from '#lib/model/interfaces.ts';

export function getFeature()