let planets = [
    "Mercury",
    "Venus",
    "Earth",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune"
];
let section = document.getElementsByTagName("section")[0];
for (let planet of planets) {
    let div = document.createElement("div");

    div.classList.add("planet");
      div.classList.add(planet.toLowerCase());

    div.textContent = planet;

    document.body.appendChild(div);
     section.appendChild(div);
}



   
