function compareToTen(num) {
    return new Promise((resolve, reject) => {
        if (num <= 10) {
            resolve("The promise should resolve");
        } else {
            reject("The promise should reject");
        }
    });
}

compareToTen(15)
    .then(result => console.log(result))
    .catch(error => console.log(error));
    compareToTen(8)
  .then(result => console.log(result))
  .catch(error => console.log(error))