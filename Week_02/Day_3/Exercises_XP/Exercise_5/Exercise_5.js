
let div = document.getElementById("container");
console.log(div);



let lists = document.querySelectorAll(".list");

lists[0].children[1].textContent = "Richard";


lists[1].children[1].remove();



for (let list of lists) {
    list.children[0].textContent = "Aymane";
}



for (let list of lists) {
    list.classList.add("student_list");
}



lists[0].classList.add("university", "attendance");



div.style.backgroundColor = "lightblue";
div.style.padding = "20px";



lists[1].lastElementChild.style.display = "none";



lists[0].children[1].style.border = "1px solid black";



document.body.style.fontSize = "20px";