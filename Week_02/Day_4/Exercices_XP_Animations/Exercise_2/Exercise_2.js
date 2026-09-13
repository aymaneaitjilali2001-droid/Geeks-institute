let div = document.getElementById("container");
let div2 = document.getElementById("animate");



function myMove() {
    let position = 0;
    let interval = setInterval(function () {
        position += 1;
        div2.style.left = position + "px";

        if (position >= div.offsetWidth - div2.offsetWidth) {
            clearInterval(interval);
        }
    }, 1);
}
