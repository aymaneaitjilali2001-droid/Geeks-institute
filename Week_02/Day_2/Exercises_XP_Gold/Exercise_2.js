const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let guestList = {
    randy: "Germany",
    karla: "France",
    wendy: "Japan",
    norman: "England",
    sam: "Argentina"
};

rl.question("What is your name? ", (name) => {

    if (name in guestList) {
        console.log(`Hi! I'm ${name}, and I'm from ${guestList[name]}.`);
    } else {
        console.log("Hi! I'm a guest.");
    }

    rl.close();
});