import { State } from "./state.js";
import { Pokemon } from "./Pokeapi.js";

export async function commandPokedex(
  state: State,
  ...args: string[]
) {


    console.log("Your Pokedex: ");

    for( const key of Object.keys(state.pokedex)){
        console.log(`- ${key}`)
    }
    
}