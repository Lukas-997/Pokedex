import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("Usage: catch <pokemon-name>");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

    // Use base_experience to decide catch chance
    // Higher base_experience = harder to catch
    const difficulty = pokemon.base_experience / 300; // normalize roughly
    const chance = Math.random();

    if (chance > difficulty) {
      console.log(`${pokemonName} was caught!`);
      console.log("You may now inspect it with the inspect command.");
      state.pokedex[pokemonName] = pokemon; // store in user's pokedex
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.log("Error catching Pokémon:", (error as Error).message);
  }
}
