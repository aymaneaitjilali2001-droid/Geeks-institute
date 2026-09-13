let allBoldItems
function getBoldItems(){
    allBoldItems=document.body.querySelectorAll("strong");
return allBoldItems
}
function highlight(){
    let allBoldItems
    allBoldItems=getBoldItems()
      allBoldItems.forEach(function(element) {
        element.style.color ="red";
    });

    
}
function returnItemsToDefault(){
     let allBoldItems
    allBoldItems=getBoldItems()
      allBoldItems.forEach(function(element) {
        element.style.color ="black";
    });

}
let p = document.body.querySelector("p")
p.addEventListener("mouseover", function(event) {
    highlight()

})
p.addEventListener("mouseout", function(event) {
    returnItemsToDefault()

})

