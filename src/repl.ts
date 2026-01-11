import { createInterface } from "node:readline";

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

    console.log(`Your command was: ${words[0]}`);

    rl.prompt();
}); 
}