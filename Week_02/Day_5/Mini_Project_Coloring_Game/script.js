const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "orange",
    "purple",
    "pink",
    "black",
    "brown",
    "gray"
];

const colorsContainer = document.getElementById("colors");
const grid = document.getElementById("grid");

let selectedColor = "black";
let isDrawing = false;



colors.forEach(function(color) {

    const colorBox = document.createElement("div");

    colorBox.classList.add("color");

    colorBox.style.backgroundColor = color;

    colorsContainer.appendChild(colorBox);


   
    colorBox.addEventListener("click", function() {

        selectedColor = color;

    });

});



for (let i = 0; i < 400; i++) {

    const square = document.createElement("div");

    square.classList.add("square");

    grid.appendChild(square);



    square.addEventListener("mousedown", function() {

        isDrawing = true;

        square.style.backgroundColor = selectedColor;

    });


}


document.addEventListener("mouseup", function() {

    isDrawing = false;

});