export type PokemonData = {
	id: number;
	name: string;
	images: PokemonImages;
	abilities: Ability[];
	types: PokemonType[];
	height: number;
	weight: number;
	moves: Move[];
};

export interface PokemonImages {
	front_default: string | null;
	back_default: string | null;
	other: {
		'official-artwork': {
			front_default: string | null;
		};
	};
}

export interface PokemonType {
	type: {
		name: string;
	};
}

export interface Ability {
	ability: {
		name: string;
	};
}

export interface Move {
	move: {
		name: string;
	};
}

export interface OwnedPokemon {
	id: number;
	poke_name: string;
	poke_data: PokemonData;
	owner: User['id'];
}

export interface PokemonCollection {
	pokemon: PokemonData[];
}

export type User = {
	id: number;
	username: string;
	email: string;
};
