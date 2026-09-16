import {data} from "./data.js"

function average_age(data){
    let sum=0
    for(let x of data ){
 
      sum+=x.age

    }
    return sum/data.length
}


console.log(average_age(data))

