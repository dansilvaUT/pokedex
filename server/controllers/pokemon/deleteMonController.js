const { deleteMon } = require('../../db/pokemon/deleteMon');

async function deleteMonController(req, res) {
	try {
		const user = req.session.user;
		const id = Number(req.params.id);

		if (!user) {
			return res.status(401).json({ error: 'Unauthorized' });
		}

		if (!Number.isSafeInteger(id) || id <= 0) {
			return res.status(400).json({ error: 'Invalid Pokémon ID' });
		}

		const mon = await deleteMon(id, user.id);

		if (!mon) {
			return res.status(404).json({ error: 'Pokémon not found' });
		}

		return res.status(204).send();
	} catch (error) {
		console.error(error);

		return res.status(500).json({
			error: 'Unable to remove Pokémon'
		});
	}
}

module.exports = deleteMonController;
