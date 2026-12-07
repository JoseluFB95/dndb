import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

export const variables = defineEnvVars({
    DATABASE_URL: {
        schema: v.pipe(v.string(), v.url())
    }
});