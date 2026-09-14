const array = [[1], [2], [3], [[[4]]], [[[5]]]];

const result = array.reduce((acc, cur) => {
    if (cur.length === 1 && Array.isArray(cur[0])) {
        acc.push(cur[0][0]);
    } else {
        acc.push(cur[0]);
    }
    return acc;
}, []);

console.log(result);


const greeting = [["Hello", "young", "grasshopper!"], ["you", "are"], ["learning", "fast!"]];
let newgreeting=greeting.map((element)=>{
    if(element.length>2){
        return `${element[0]} ${element[1]} ${element[2]}`}
    
    else{
        return `${element[0]} ${element[1]}`}
    }
    
    )
newgreeting.reduce(
  (acc, cur) => {
    return acc.concat(cur);
  })
  let x = greeting.map(element => element.join(" ")).join(" ");


console.log(newgreeting)

console.log(x);
const trapped = [[[[[[[[[[[[[[[[[[[[[[[[[[3]]]]]]]]]]]]]]]]]]]]]]]]]]
x=trapped
while(Array.isArray(x[0])){
    x=x[0]

}
console.log(x)