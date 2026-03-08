import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./Pokeapi.js";
import {Cache} from "./pokecache.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;

};

export type State = {
    rl: Interface,
    commands: Record<string, CLICommand> ,
    pokeAPI: PokeAPI,
    nextLocationsURL: string | null,
    prevLocationsURL: string | null,
    currentLocationName: string | null,

}

export function initState(): State {

    const cache = new Cache(10000)
    const state: State = {
        rl: rl,
        commands: getCommands(),
        pokeAPI: new PokeAPI(cache),
        nextLocationsURL: null,
        prevLocationsURL: null, 
        currentLocationName: null,
    }

    return state;

}

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > "
});