import { error, redirect } from '@sveltejs/kit';

export const getCollection = async (
	fetch: typeof globalThis.fetch,
	sessionId: string | undefined
) => {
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

	return response.json();
};
