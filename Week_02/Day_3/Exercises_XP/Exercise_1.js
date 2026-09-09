
function displayNumbersDivisible(divisor){
    let sum =0
     for (let i = 0; i <= 500; i++) {
        if (i%divisor==0)
            sum+=i
        
    }
    console.log("sum",sum)
}
displayNumbersDivisible(23)
