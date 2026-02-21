// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import type {State} from "./state.js";
import { initState } from "./state.js";

function main() {

  const state: State = initState();
  
  startREPL(state);
}

main();