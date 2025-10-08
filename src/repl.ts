import { cleanInput } from "./cleanInput.js";
import type { State } from "./state.js";

export async function startREPL(state: State) {
  const rl = state.rl;

  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.error(`Error running command ${commandName}:`, err);
    }

    rl.prompt();
  });
}
