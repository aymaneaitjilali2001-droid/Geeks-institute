let age = [20,5,12,43,98,55];
let sum=0
for(x of age){
    sum+=x
}
console.log("sum",sum)
let y=0
for(x of age){
    if(x>y){
        y=x
    }
        
}
console.log(y)
