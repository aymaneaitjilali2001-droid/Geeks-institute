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

// Créer les couleurs
colors.forEach(function(color) {

    const colorBox = document.createElement("div");

    colorBox.classList.add("color");

    colorBox.style.backgroundColor = color;

    colorsContainer.appendChild(colorBox);

    // Choisir une couleur
    colorBox.addEventListener("click", function() {

        selectedColor = color;

    });

});

// Créer les 400 carrés
for (let i = 0; i < 400; i++) {

    const square = document.createElement("div");

    square.classList.add("square");

    grid.appendChild(square);

    // Commencer à dessiner
    square.addEventListener("mousedown", function() {

        isDrawing = true;

        square.style.backgroundColor = selectedColor;

    });

    // Dessiner en passant sur les carrés
    square.addEventListener("mouseover", function() {

        if (isDrawing) {

            square.style.backgroundColor = selectedColor;

        }

    });
}

// Arrêter de dessiner
document.addEventListener("mouseup", function() {

    isDrawing = false;

});