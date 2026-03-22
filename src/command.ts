import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Display a help message.",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex.",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Get the next page of locations.",
      callback: commandMapForward,
    },
    mapb: {
      name: "mapb",
      description: "Get the previous page of locations.",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Get a list of pokemon at the current location.",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Throw a pokeball at a pokemon and attempt to catch it.",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon record in the Pokedex.",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "View all the pokmemon you have caught in your pokedex.",
      callback: commandPokedex,
    },
  };
}

