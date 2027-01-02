import type { PageServerLoad } from './$types';
import { getCollection } from '$lib/server/pokemon/getCollection';

export const load: PageServerLoad = async ({ fetch, cookies, depends }) => {
	depends('app:collection');

	const collection = await getCollection(fetch, cookies.get('connect.sid'));

	return { collection };
};
