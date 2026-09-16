const { readFile, writeFile } = require("./fileManager");

async function main() {
  try {
    const data1 = await readFile("./Hello World.txt");
    console.log(data1);

    const data2 = await readFile("./Bye World.txt");
    console.log(data2);

    const message = await writeFile("./Bye World.txt", "Writing to the file");
    console.log(message);

    const data3 = await readFile("./Bye World.txt");
    console.log(data3);

  } catch (err) {
    console.error(err);
  }
}

main();