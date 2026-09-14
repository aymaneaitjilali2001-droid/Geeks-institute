let a = [2];
let b = [2];
let c={}
let d={}
console.log(a===b);
console.log(c===d);
const object1 = { number: 5 }; 
const object2 = object1; 
const object3 = object2; 
const object4 = { number: 5};

object1.number = 4;
console.log(object2.number)
console.log(object3.number)
console.log(object4.number)


class Animal {
    constructor(name,color){
        this.name=name
        this.color=color

    }
}
class Mammal extends Animal {
    constructor(name,color,type){
        super(name,color)
        this.type = type;
      

    }
     sound(makes) {
        return `${makes} I'm a ${this.type}, named ${this.name} and I'm ${this.color[0]} and ${this.color[1]}`;
    }

}
let farmerCow =new Mammal("lily",["brown","white"],"cow")

console.log(farmerCow.sound("Mooo"))

