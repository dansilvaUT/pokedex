const sql = require('../db');

async function selectUserMons(user_id) {
	const mons = await sql`
		SELECT * FROM pokedex.owned_mons
		WHERE owner = ${user_id}
		ORDER BY id DESC;
	`;

	return mons;
}

module.exports = {
	selectUserMons
};
