
const fruits = ["apple", "orange"];
const vegetables = ["carrot", "potato"];

const result = ['bread', ...vegetables, 'chicken', ...fruits];

// Expected output:
// ["bread", "carrot", "potato", "chicken", "apple", "orange"]

const country = "USA";

// Expected output:
// ["U", "S", "A"]

let newArray = [...[,,]];

// Expected output:
// [undefined, undefined]
