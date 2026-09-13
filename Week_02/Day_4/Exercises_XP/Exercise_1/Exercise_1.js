Math.random();

let h1 = document.body.querySelector("h1");
let article = document.querySelector("article");
let p = document.querySelectorAll("p");
let btn = document.querySelector("#btn");

article.lastElementChild.remove();
let h2 = document.querySelector("h2");

h2.addEventListener("click", function() {
    this.style.backgroundColor = "red";
});
let h3 = document.querySelector("h3");

h3.addEventListener("click", function() {
       h3.style.display = "none";
});
btn.addEventListener("click", function() {
    p.forEach(function(element) {
        element.style.fontWeight = "bold";
    });
});
h1.addEventListener("mouseover", function() {
    let randomSize = Math.floor(Math.random() * 101);
    h1.style.fontSize = randomSize + "px";
});
p[1].addEventListener("mouseover", function() {
    p[1].style.opacity = "0";
    p[1].style.transition= "opacity 1s";
});


console.log(h2);