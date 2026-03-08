import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    
    const words = input.trim().toLowerCase().split(/\s+/);
    return words;
}

export async function startREPL(state: State){
    

  state.rl.prompt();

  state.rl.on("line", async (input) => {
    try {
      const words = cleanInput(input);
      if (words.length === 0 || words[0] === "") {
          state.rl.prompt();
          return;
      }

      const cmdName = words[0];
      const args = words.slice(1);
      const cmd = state.commands[cmdName];

      if (!cmd) {
        console.log(`Unknown command: "${cmdName}". Type "help" for a list of commands.`);
        state.rl.prompt();
        return;
      }

      await cmd.callback(state, ...args);

      // If exit called rl.close(), readline will stop prompting anyway,
      // but calling prompt after close can be noisy. So check:
      if (!state.rl.close) state.rl.prompt();
    } catch (err) {
      console.log((err as Error).message);
    }
  });

  state.rl.on("close", () => {
    console.log("Goodbye!");
  });
}