const colors = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
let newcolors=colors.map((element,index)=>{
return `${index+1}#choice is ${element}`

})
newcolors.forEach((element)=>console.log(element))

function checkcolor (colors){
  if (colors.includes("Violet") ){
    console.log("Yeah")
  }else{
    console.log("No...")
  }

}
checkcolor(colors)