import axios from 'axios';

const url = 'https://pokeapi.co/api/v2/pokemon/';

const getPokemon = async (name: string) => {
	const sanitized = name.toLowerCase().trim();
	const response = await axios.get(`${url}${encodeURIComponent(sanitized)}`);

	return response.data;
};

export default getPokemon;
