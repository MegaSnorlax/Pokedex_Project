import { State } from "./state.js";
import { ShallowLocations } from "./Pokeapi.js";

export async function commandMapForward(
  state: State
) {
    try{
        let locations: ShallowLocations | undefined;
        if( state.nextLocationsURL){
            locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        } else {
            locations = await state.pokeAPI.fetchLocations();
        }
        if (locations === undefined) {
            throw new Error(`locations are undefined`);
        }
        state.prevLocationsURL = locations.previous;
        state.nextLocationsURL = locations.next;
        state.currentLocationName = locations.results[0].name;

        for (const location of locations.results) {
            console.log(location.name);
        }
    } catch(err){
        console.error(err);
        throw err;
    }
}

export async function commandMapBack(
  state: State
) {
    try{
        let locations: ShallowLocations | undefined;
        if( state.prevLocationsURL){
            locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        } else {
            console.log("you're on the first page");
            return;
        }
        if (locations === undefined) {
            throw new Error(`locations are undefined`);
        }
        state.prevLocationsURL = locations.previous;
        state.nextLocationsURL = locations.next;
        state.currentLocationName = locations.results[0].name;

        for (const location of locations.results) {
            console.log(location.name);
        }
    } catch(err){
        console.error(err);
        throw err;
    }
}