CREATE SCHEMA IF NOT EXISTS pokedex;

-- Users table
CREATE TABLE IF NOT EXISTS pokedex.users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Owned Pokemon table
CREATE TABLE IF NOT EXISTS pokedex.owned_mons (
    id SERIAL PRIMARY KEY,
    pokemon_name VARCHAR(255) NOT NULL,
    poke_data JSONB NOT NULL,
    owner INTEGER NOT NULL,

    CONSTRAINT fk_owner
        FOREIGN KEY (owner)
        REFERENCES pokedex.users(id)
        ON DELETE CASCADE,

    CONSTRAINT owned_mons_owner_pokemon_unique
        UNIQUE (owner, pokemon_name)
);