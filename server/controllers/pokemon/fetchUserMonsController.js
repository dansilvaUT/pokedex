const { selectUserMons } = require('../../db/pokemon/selectUserMons');

async function fetchUserMonsController(req, res) {
	try {
		const user = req.session.user;

		if (!user) {
			return res.status(401).json({ error: 'Unauthorized' });
		}

		const mons = await selectUserMons(user.id);

		return res.status(200).json(mons);
	} catch (error) {
		console.error(error);

		return res.status(500).json({
			error: 'Unable to retrieve Pokémon'
		});
	}
}

module.exports = fetchUserMonsController;
