import fs from "fs";

export function read() {
    fs.readFile("file.txt", "utf8", (err, data) => {
        if (err) {
            console.log(err.message);
            return;
        }

        console.log(data);
    });
}