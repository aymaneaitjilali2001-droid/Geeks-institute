let input =document.body.querySelector("input")
let select=document.body.querySelector("select")

function removecolor(){

 select.remove(select.selectedIndex)
}
input.addEventListener("click",function(event){
    removecolor()
})
