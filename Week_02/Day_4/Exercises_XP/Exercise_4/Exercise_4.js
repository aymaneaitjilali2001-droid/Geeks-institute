let radius = document.getElementById("radius");
let volume = document.getElementsByName("volume");
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let radiusValue = Number(radius.value);

    if (!isNaN(radiusValue)) {
        let result = (4 / 3) * Math.PI * radiusValue ** 3;

        volume[0].value = result;
    }
});