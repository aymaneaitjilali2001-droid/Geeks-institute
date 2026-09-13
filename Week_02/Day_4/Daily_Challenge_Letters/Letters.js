let input = document.getElementById("letters");

input.addEventListener("input", function() {
    input.value = input.value.replace(/[^\p{L}]/gu, "");
});
console.log(input)