import { State } from "./state.js";
import { Pokemon } from "./Pokeapi.js";

export async function commandInspect(
  state: State,
  ...args: string[]
) {
        let pokemonToInspect = "";
        if(args[0]){
            pokemonToInspect = args[0];
        } else {
            throw new Error("Please provide a pokemon to inspect.");
        }



        if( pokemonToInspect in state.pokedex){

            const pokemonRecord = state.pokedex[pokemonToInspect]

            console.log(formatPokemon(pokemonRecord))

        } else {
            console.log(`No record for ${pokemonToInspect} in the Pokedex.`);
        }
    
}

export function formatPokemon(pokemon: Pokemon): string {
  const statsOutput = pokemon.stats
    .map((stat) => `  -${stat.stat.name}: ${stat.base_stat}`)
    .join("\n");

  const typesOutput = pokemon.types
    .map((typeInfo) => `  - ${typeInfo.type.name}`)
    .join("\n");

  return `Name: ${pokemon.name}
Height: ${pokemon.height}
Weight: ${pokemon.weight}
Stats:
${statsOutput}
Types:
${typesOutput}`;
}