const people = ["Greg", "Mary", "Devon", "James"];
people.shift()
console.log("1",people)
people[2]="Jason"
console.log("2",people)
people.push("Aymane")
console.log("3",people)
console.log("4",people.indexOf("Mary"));
console.log("5",people.slice(1,3))
console.log("6",people.indexOf("Foo"));//Parce que "Food" n'existe pas dans le tableau.
let last=people[people.length-1]
console.log("7",last)
for (const person of people) {

    console.log("8", person);
}
for (const person of people) {
    console.log("9", person);
    if (person === "Devon") {
        break;
    }


}