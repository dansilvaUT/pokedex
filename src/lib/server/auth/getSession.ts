export const getSession = async (fetch: typeof globalThis.fetch, sessionId: string | undefined) => {
	return fetch('http://localhost:3000/api/auth/session', {
		headers: {
			cookie: `connect.sid=${sessionId ?? ''}`
		}
	});
};
