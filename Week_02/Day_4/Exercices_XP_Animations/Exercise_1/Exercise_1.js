setTimeout(function () {
    alert("Hello World")
}, 2000);
setTimeout(function () {
    let div=document.getElementById("container")
    let p =document.createElement("p");
    p.innerText="Hello World";
    div.appendChild(p)
}, 2000);
let interval = setInterval(function () {
    let div = document.getElementById("container");

    let p = document.createElement("p");
    p.innerText = "Hello World";

    div.appendChild(p);

    if (div.children.length >= 5) {
        clearInterval(interval);
    }
}, 2000);

let button =document.getElementById("clear");
button.addEventListener("click",function(event){
    clearInterval(interval)

})

setTimeout()    // attend → exécute UNE fois
setInterval()   // attend → exécute → attend → exécute → ...
