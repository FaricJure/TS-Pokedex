import { createInterface } from "node:readline";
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
        let test = cleanInput(input);
        if (test.length === 0) {
            rl.prompt();
            return;
        }
        console.log(`Your command was: ${test[0]}`);
        rl.prompt();
    });
}
