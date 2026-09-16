import {greet} from "./greeting.js";
import{displayColorfulMessage} from "./colorful-message.js";
import {readFile} from "./files/read-file.js";

console.log(greet("Aymane"));

displayColorfulMessage();

console.log(readFile());
