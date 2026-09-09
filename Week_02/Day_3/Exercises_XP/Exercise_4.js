const prompt = require("prompt-sync")();

function hotelCost() {
    let nights;

    do {
        nights = prompt("How many nights would you like to stay? ");
    } while (nights.trim() === "" || isNaN(nights));

    return Number(nights) * 140;
}

function planeRideCost() {
    let destination;

    do {
        destination = prompt("What is your destination? ");
    } while (destination.trim() === "");

    if (destination === "London") {
        return 183;
    } else if (destination === "Paris") {
        return 220;
    } else {
        return 300;
    }
}

function rentalCarCost() {
    let days;

    do {
        days = prompt("How many days would you like to rent the car? ");
    } while (days.trim() === "" || isNaN(days));

    let total = Number(days) * 40;

    if (days > 10) {
        total = total * 0.95;
    }

    return total;
}

function totalVacationCost() {
    let hotel = hotelCost();
    let plane = planeRideCost();
    let car = rentalCarCost();

    console.log("The car cost: $" + car);
    console.log("The hotel cost: $" + hotel);
    console.log("The plane tickets cost: $" + plane);

    return hotel + plane + car;
}

console.log("Total vacation cost: $" + totalVacationCost());