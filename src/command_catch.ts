import { State } from "./state.js";
import { Location, Pokemon } from "./Pokeapi.js";

export async function commandCatch(
  state: State,
  ...args: string[]
) {
    try{

        // removing location checking logic 

        // // get the current location
        // const currentLocation: string = state.currentLocationName ?? "";
    
        // // get a list of pokemon in the current location

        // let pokemonAtLocation: string[] = []

        // let fullLocation: Location | undefined;
        // fullLocation = await state.pokeAPI.fetchExplore(currentLocation);
        // if(fullLocation){
        //     for( const pokemon of fullLocation?.pokemon_encounters){
        //         pokemonAtLocation.push(pokemon.pokemon.name)
        //     }
        // }

        // // check if the pokemon they want to catch is in the list
        // let pokemonToCatch = "";
        // if(args[0]){
        //     pokemonToCatch = args[0];
        // } else {
        //     throw new Error("Please provide a pokemon to catch.");
        // }
        // const pokemonIsNear: boolean = pokemonAtLocation.includes(pokemonToCatch)

        // // attempt to catch it 
        // if(!pokemonIsNear){
        //     throw new Error("Pokemon is not in the vicinity.");
        // }

        let pokemonToCatch = "";
        if(args[0]){
            pokemonToCatch = args[0];
        } else {
            throw new Error("Please provide a pokemon to catch.");
        }


        // get information about the pokemon

        try{
            const pokemonInfo: Pokemon | undefined = await state.pokeAPI.fetchPokemon(pokemonToCatch);


            // print throwing message 
            console.log(`Throwing a Pokeball at ${pokemonToCatch}...`);
        
            if(!pokemonInfo){
                throw new Error("Could not retrieve pokemon info.");
            }
            const pokemonBaseExperience: number = pokemonInfo.base_experience;

            // use information to calculate probablity of catch 
            const isCaught: boolean = attemptCatch(pokemonBaseExperience);

            
            // if not caught
            // print escaped message
            if(!isCaught){
                console.log(`${pokemonToCatch} escaped!`);
            }

            // if caught
            // print caught message
            // add pokemon to the pokedex
            else {
                console.log(`${pokemonToCatch} was caught!`);
                state.pokedex[pokemonToCatch] = pokemonInfo;
            }
        }
        catch {
            console.log(`${pokemonToCatch} is not a real pokemon.`);
            return
        }

    } catch(err){
        console.error(err);
        throw err;
    }
}

function getCatchChance(baseExperience: number): number {
  const minXP = 36;
  const maxXP = 608;

  const normalized = (baseExperience - minXP) / (maxXP - minXP);
  const maxCatchChance = 0.8;
  const minCatchChance = 0.1;

  return maxCatchChance - normalized * (maxCatchChance - minCatchChance);
}

function attemptCatch(baseExperience: number): boolean {
  const catchChance = getCatchChance(baseExperience);
  return Math.random() < catchChance;
}