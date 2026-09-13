let shoppingList = [];

let form = document.createElement("form");

let input = document.createElement("input");

input.value = "AddItem";
input.type = "button";

form.appendChild(input);

input.addEventListener("click", function () {
    addItem(input.value);
});

function addItem(item) {
    shoppingList.push(item);
}

let input1 = document.createElement("input");

input1.value = "ClearAll";
input1.type = "button";

form.appendChild(input1);

input1.addEventListener("click", function () {
    clearAll();
});

function clearAll() {
    shoppingList = [];
}

