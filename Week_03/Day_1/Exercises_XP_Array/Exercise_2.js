const colors = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
const ordinal = ["th","st","nd","rd"];

let i=0
colors.forEach((x,index)=>{
         i++
        if(i==1){
            console.log(`${index+1} ${ordinal[1]} choice is ${x}`)
        }
        else if(i==2){
            console.log(`${index+1} ${ordinal[2]} choice is ${x}`)
        }
         else if(i==3){
            console.log(`${index+1} ${ordinal[3]} choice is ${x}`)

        }
        else {
            console.log(`${index+1} ${ordinal[0]} choice is ${x}`)
        }

})