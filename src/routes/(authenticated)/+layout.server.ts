import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ fetch, cookies }) => {
	const response = await fetch('http://localhost:3000/api/auth/session', {
		headers: {
			cookie: `connect.sid=${cookies.get('connect.sid') ?? ''}`
		}
	});

	if (response.status === 404 || response.status === 401) {
		redirect(303, '/login');
	}

	if (!response.ok) {
		throw new Error('Unable to verify session');
	}

	return {
		user: await response.json()
	};
};
