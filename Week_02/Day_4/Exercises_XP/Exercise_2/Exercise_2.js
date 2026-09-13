let form=document.body.querySelector("form");
let input1=document.getElementById("fname");
let input2=document.getElementById("lname");
let input11=document.getElementsByName("firstname")
let input22=document.getElementsByName("lastname")
let ul = document.querySelector(".usersAnswer");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let firstName = input1.value;
    let lastName = input2.value;

    if (firstName !== "" && lastName !== "") {

        let li1 = document.createElement("li");
        li1.textContent = firstName;

        let li2 = document.createElement("li");
        li2.textContent = lastName;

        ul.appendChild(li1);
        ul.appendChild(li2);
    }
});
console.log("form",form)

console.log( "the inputs by their id = ",input1, input2);
console.log( "the inputs by their name= ",input11, input22);
