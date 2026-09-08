const building = {
    numberOfFloors: 4,
    numberOfAptByFloor: {
        firstFloor: 3,
        secondFloor: 4,
        thirdFloor: 9,
        fourthFloor: 2,
    },
    nameOfTenants: ["Sarah", "Dan", "David"],
    numberOfRoomsAndRent:  {
        sarah: [3, 990],
        dan:  [4, 1000],
        david: [1, 500],
    },
}
console.log("the number of floors =",building.numberOfFloors)
console.log(`The number of apartments located on the 1st floor is ${building.numberOfAptByFloor.firstFloor}, and on the 3rd floor it is ${building.numberOfAptByFloor.thirdFloor}`)
console.log(` the name of the second tenant is ${building.nameOfTenants[1]} and the number of rooms he has in his apartment ${building.numberOfRoomsAndRent.dan[0]}.`)
let sum = building.numberOfRoomsAndRent.sarah[1]+building.numberOfRoomsAndRent.david[1]
if (sum>building.numberOfRoomsAndRent.dan[1]){
    building.numberOfRoomsAndRent.dan[1]+=200
}
console.log(` Dan's rent is  ${building.numberOfRoomsAndRent.dan[1]}.`)
