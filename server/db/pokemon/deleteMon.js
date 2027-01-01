const sql = require('../db');

async function deleteMon(id, user_id) {
	const [mon] = await sql`
		DELETE FROM pokedex.owned_mons
		WHERE id = ${id}
		AND owner = ${user_id}
		RETURNING *;
	`;

	return mon;
}

module.exports = {
	deleteMon
};
