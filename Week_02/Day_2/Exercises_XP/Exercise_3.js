let number = Number(prompt("Enter a number:"));

console.log(typeof number);

while (number < 10) {
    number = Number(prompt("Enter a new number:"));
}

console.log("The number is:", number);