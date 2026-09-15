function createPerson(fullName, mass, height) {
    return {
        fullName: fullName,
        mass: mass,
        height: height,

        calculateBMI: function() {
            return this.mass / (this.height * this.height);
        }
    };
}

function compareBMI(person1, person2) {

    


    let bmi1 = person1.calculateBMI();
    let bmi2 = person2.calculateBMI();

    if (bmi1 > bmi2) {
        console.log(person1.fullName + " has the largest BMI.");
    } else if (bmi2 > bmi1) {
        console.log(person2.fullName + " has the largest BMI.");
    } else {
        console.log("Both people have the same BMI.");
    }
}

let person1 = createPerson("John", 80, 1.75);
let person2 = createPerson("Mark", 70, 1.80);
compareBMI(person1, person2);

compareBMI(person1, person2);