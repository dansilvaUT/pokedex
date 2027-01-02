import type { PageServerLoad } from './$types';
import { loadCollection } from '$lib/server/pokemon/loadCollection';

export const load = loadCollection satisfies PageServerLoad;
