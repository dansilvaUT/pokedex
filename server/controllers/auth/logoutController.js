async function logoutUser(req, res) {
	try {
		await new Promise((resolve, reject) => {
			req.session.destroy((error) => {
				if (error) return reject(error);

				resolve();
			});
		});

		res.clearCookie('connect.sid');

		return res.status(200).json({
			message: 'Successfully logged out'
		});
	} catch (error) {
		console.error(error);

		return res.status(500).json({
			error: 'Unable to log out'
		});
	}
}

module.exports = logoutUser;
