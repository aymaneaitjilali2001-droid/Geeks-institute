import { greet } from "./commands/greet.js";
import { read } from "./commands/read.js";
import { fetchData } from "./commands/fetch.js";

const commands = {
    greet: greet,
    read: read,
    fetch: fetchData
};

const command = process.argv[2];

if (commands[command]) {
    commands[command]();
} else {
    console.log("Unknown command");
}