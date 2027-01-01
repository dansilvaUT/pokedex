import axios from 'axios';
import type { PokemonData } from '$lib/types/types';

const url = 'https://pokeapi.co/api/v2/pokemon/';
const apiUrl = '/api/pokemon/';

const getPokemon = async (name: string) => {
	const sanitized = name.toLowerCase().trim();
	const response = await axios.get(`${url}${encodeURIComponent(sanitized)}`);

	return response.data;
};

const addPokemon = async (pokemon: PokemonData) => {
	const response = await axios.post(`${apiUrl}add-mon`, pokemon);
	return response.data;
};

const deletePokemon = (id: number) => {
	return axios.delete(`/api/pokemon/delete-mon/${id}`);
};

export default getPokemon;
export { addPokemon, deletePokemon };
