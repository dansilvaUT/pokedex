import type { PageServerLoad } from './$types';
import { error, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ fetch, cookies, depends }) => {
	depends('app:collection');
	const sessionId = cookies.get('connect.sid');

	const response = await fetch('http://localhost:3000/api/pokemon/fetch-user-mons', {
		headers: {
			cookie: `connect.sid=${encodeURIComponent(sessionId ?? '')}`
		}
	});

	if (response.status === 401) {
		redirect(303, '/login');
	}

	if (!response.ok) {
		error(500, 'Unable to retrieve Pokémon collection');
	}

	return {
		collection: await response.json()
	};
};
