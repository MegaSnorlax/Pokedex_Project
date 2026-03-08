import { State } from "./state.js";
import { Location } from "./Pokeapi.js";

export async function commandExplore(
  state: State,
  ...args: string[]
) {
    try{
        let fullLocation: Location | undefined;
        let locationName = "";
        if(args[0]){
            locationName = args[0];
        } else {
            locationName = "mt-coronet-3f";
        }
        fullLocation = await state.pokeAPI.fetchExplore(locationName);
        if(fullLocation){
            console.log(`Exploring ${fullLocation.name}...`)
            for( const pokemon of fullLocation?.pokemon_encounters){
                console.log(`- ${pokemon.pokemon.name}`)
            }
        }

    } catch(err){
        console.error(err);
        throw err;
    }
}