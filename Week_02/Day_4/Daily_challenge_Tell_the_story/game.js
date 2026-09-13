let form = document.querySelector("form");

let noun = document.getElementById("noun");
let adjective = document.getElementById("adjective");
let person = document.getElementById("person");
let verb = document.getElementById("verb");
let place = document.getElementById("place");
let story = document.getElementById("story");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nounValue = noun.value;
    let adjectiveValue = adjective.value;
    let personValue = person.value;
    let verbValue = verb.value;
    let placeValue = place.value;

    if (
        nounValue !== "" &&
        adjectiveValue !== "" &&
        personValue !== "" &&
        verbValue !== "" &&
        placeValue !== ""
    ) {
        story.textContent =
            `${personValue} went to ${placeValue} and saw a ${adjectiveValue} ${nounValue}. Then, they decided to ${verbValue}.`;
    }
});

let shuffle = document.getElementById("shuffle");

shuffle.addEventListener("click", function() {

    let nounValue = noun.value;
    let adjectiveValue = adjective.value;
    let personValue = person.value;
    let verbValue = verb.value;
    let placeValue = place.value;

   
    if (
        nounValue === "" ||
        adjectiveValue === "" ||
        personValue === "" ||
        verbValue === "" ||
        placeValue === ""
    ) {
        story.textContent = "Please fill in all the fields.";
        return;
    }

    let stories = [
        `${personValue} went to ${placeValue} and saw a ${adjectiveValue} ${nounValue}. Then they decided to ${verbValue}.`,

        `One day, ${personValue} found a ${adjectiveValue} ${nounValue} in ${placeValue}. They wanted to ${verbValue}.`,

        `${personValue} was in ${placeValue} when a ${adjectiveValue} ${nounValue} appeared. They decided to ${verbValue}.`
    ];

    
    let randomIndex = Math.floor(Math.random() * stories.length);

    story.textContent = stories[randomIndex];
});