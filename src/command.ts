import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMapForward, commandMapBack } from "./command_map.js";
import { commandExplore } from "./command_explore.js";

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
      callback: commandExplore,
    },
  };
}

