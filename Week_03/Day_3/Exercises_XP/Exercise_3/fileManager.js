const fs = require("fs");

async function readFile(filepath) {
  return await new Promise((resolve, reject) => {
    fs.readFile(filepath, "utf8", (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
}

async function writeFile(filepath, content) {
  return await new Promise((resolve, reject) => {
    fs.writeFile(filepath, content, "utf8", (err) => {
      if (err) {
        reject(err);
      } else {
        resolve(`Successfully wrote to ${filepath}`);
      }
    });
  });
}

module.exports = { readFile, writeFile };

