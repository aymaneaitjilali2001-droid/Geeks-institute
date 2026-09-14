const users = { user1: 18273, user2: 92833, user3: 90315 }

let newarry=Object.entries(users).map((element)=>{
    console.log(element);
    console.log(element[1])
    element[1]*=2
return element}
)

console.log(newarry)
