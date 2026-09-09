function changeEnough(itemPrice, amountOfChange) {
    let sum = 0;

    sum += amountOfChange[0] * 0.25; // quarters
    sum += amountOfChange[1] * 0.10; // dimes
    sum += amountOfChange[2] * 0.05; // nickels
    sum += amountOfChange[3] * 0.01; // pennies

    return sum >= itemPrice;
}
console.log(changeEnough(14.11, [2,100,0,0]))
console.log(changeEnough(0.75, [0,0,20,5]))