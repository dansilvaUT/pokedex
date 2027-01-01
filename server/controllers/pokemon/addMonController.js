const { insertMon } = require('../../db/pokemon/insertMon');

async function addMonController(req, res) {
	try {
		const user = req.session.user;
		const pokemon = req.body;

		if (!user) {
			return res.status(401).json({ error: 'Unauthorized' });
		}

		if (typeof pokemon?.name !== 'string' || !pokemon.name.trim()) {
			return res.status(400).json({ error: 'Invalid Pokémon data' });
		}

		const mon = await insertMon({
			pokemon_name: pokemon.name,
			poke_data: pokemon,
			owner_id: user.id
		});

		return res.status(201).json(mon);
	} catch (error) {
		if (error.code === '23505') {
			return res.status(409).json({
				error: 'Pokémon already in your collection'
			});
		}

		console.error(error);

		return res.status(500).json({
			error: 'Unable to add Pokémon'
		});
	}
}

module.exports = addMonController;
