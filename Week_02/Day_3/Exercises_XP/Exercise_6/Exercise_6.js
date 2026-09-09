

let nav = document.getElementById("navBar");

nav.setAttribute("id", "socialNetworkNavigation");




let ul = nav.querySelector("ul");

let newLi = document.createElement("li");



let text = document.createTextNode("Logout");



newLi.appendChild(text);




ul.appendChild(newLi);



let firstLi = ul.firstElementChild;
let lastLi = ul.lastElementChild;




console.log(firstLi.textContent);
console.log(lastLi.textContent);