import type { State } from "./state.js";

export async function commandExplore(state: State, areaName?: string): Promise<void> {
  if (!areaName) {
    console.log("Usage: explore <location-area>");
    return;
  }

  console.log(`Exploring ${areaName}...`);

  try {
    const data = await state.pokeAPI.fetchLocation(areaName);
    console.log("Found Pokemon:");
    for (const encounter of data.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (err) {
    console.log("Error exploring area:", (err as Error).message);
  }
}
