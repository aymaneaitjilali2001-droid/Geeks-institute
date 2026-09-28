// ============================================
// Exercise 1
// ============================================

const person = {
    name: 'John Doe',
    age: 25,
    location: {
        country: 'Canada',
        city: 'Vancouver',
        coordinates: [49.2827, -123.1207]
    }
};

const {
    name,
    location: {
        country,
        city,
        coordinates: [lat, lng]
    }
} = person;

console.log(
    `I am ${name} from ${city}, ${country}. Latitude(${lat}), Longitude(${lng})`
);


// ============================================
// Exercise 2
// ============================================

function displayStudentInfo(objUser) {
    const { first, last } = objUser;

    return `Your full name is ${first} ${last}`;
}

console.log(
    displayStudentInfo({ first: 'Elie', last: 'Schoppik' })
);


// ============================================
// Exercise 3
// ============================================

const users = {
    user1: 18273,
    user2: 92833,
    user3: 90315
};

const newArray = Object.entries(users).map((element) => {
    element[1] *= 2;
    return element;
});

console.log(newArray);


// ============================================
// Exercise 4
// ============================================

class Person {
    constructor(name) {
        this.name = name;
    }
}

const member = new Person('John');

console.log(typeof member);


// ============================================
// Exercise 5
// ============================================

class Dog {
    constructor(name) {
        this.name = name;
    }
}

class Labrador extends Dog {
    constructor(name, size) {
        super(name);
        this.size = size;
    }
}


// ============================================
// Exercise 6
// ============================================

let a = [2];
let b = [2];
let c = {};
let d = {};

console.log(a === b);
console.log(c === d);


// ============================================
// Exercise 7
// ============================================

const object1 = { number: 5 };
const object2 = object1;
const object3 = object2;
const object4 = { number: 5 };

object1.number = 4;

console.log(object2.number);
console.log(object3.number);
console.log(object4.number);


// ============================================
// Exercise 8
// ============================================

class Animal {
    constructor(name, color) {
        this.name = name;
        this.color = color;
    }
}

class Mammal extends Animal {
    constructor(name, color, type) {
        super(name, color);
        this.type = type;
    }

    sound(makes) {
        return `${makes} I'm a ${this.type}, named ${this.name} and I'm ${this.color[0]} and ${this.color[1]}`;
    }
}

let farmerCow = new Mammal(
    "lily",
    ["brown", "white"],
    "cow"
);

console.log(farmerCow.sound("Mooo"));