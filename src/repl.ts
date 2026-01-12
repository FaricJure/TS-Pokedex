import { createInterface } from "node:readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
    const cleanInp = input.trim().toLocaleLowerCase().split(" ").filter((word) => word !== "");

    return cleanInp;
}

export function startREPL() {
    console.log("REPL started. Type your commands.");

    const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
});

    rl.prompt();

    rl.on('line', (input) => {
        let words = cleanInput(input);

        if (words.length === 0) {
            rl.prompt();
            return;
        }


    const commandName = words[0];
    
    const commands = getCommands();
    const cmd = commands[commandName];
    if (!cmd) {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`,
      );
      rl.prompt();
      return;
    }

    try {
      cmd.callback(commands);
    } catch (e) {
      console.log(e);
    }

    console.log(`Your command was: Unknown command`);

    rl.prompt();
}); 
}