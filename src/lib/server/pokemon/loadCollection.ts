import type { ServerLoad } from '@sveltejs/kit';
import { getCollection } from './getCollection';

export const loadCollection: ServerLoad = async ({ fetch, cookies, depends }) => {
	depends('app:collection');

	const collection = await getCollection(fetch, cookies.get('connect.sid'));

	return { collection };
};
