const fs = require("fs");

const directory = ".";

fs.readdir(directory, (err, files) => {
  if (err) {
    console.error("Error reading directory:", err);
    return;
  }

  files.forEach((file) => {
    console.log(file);
  });
});