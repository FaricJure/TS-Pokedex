import { createInterface } from "node:readline";
import { getCommands } from "./command_registry.js";
export function cleanInput(input) {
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
        if (words[0] === "exit") {
            getCommands().exit.callback(getCommands());
            rl.prompt();
            return;
        }
        if (words[0] === "help") {
            getCommands().help.callback(getCommands());
            rl.prompt();
            return;
        }
        console.log(`Your command was: Unknown command`);
        rl.prompt();
    });
}
