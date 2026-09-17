const morse = `{
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
  "a": ".-",
  "b": "-...",
  "c": "-.-.",
  "d": "-..",
  "e": ".",
  "f": "..-.",
  "g": "--.",
  "h": "....",
  "i": "..",
  "j": ".---",
  "k": "-.-",
  "l": ".-..",
  "m": "--",
  "n": "-.",
  "o": "---",
  "p": ".--.",
  "q": "--.-",
  "r": ".-.",
  "s": "...",
  "t": "-",
  "u": "..-",
  "v": "...-",
  "w": ".--",
  "x": "-..-",
  "y": "-.--",
  "z": "--..",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "!": "-.-.--",
  "-": "-....-",
  "/": "-..-.",
  "@": ".--.-.",
  "(": "-.--.",
  ")": "-.--.-"
}`;

function toJs(morse) {
    return new Promise((resolve, reject) => {

        let morseJS = JSON.parse(morse);

        if (Object.keys(morseJS).length === 0) {
            reject("Error: Morse object is empty");
        } else {
            resolve(morseJS);
        }
    });
}


function toMorse(morseJS) {
    return new Promise((resolve, reject) => {

        let word = prompt("Enter a word or sentence:");

        let result = [];

        for (let char of word.toLowerCase()) {

            if (char === " ") {
                result.push(" ");
            }
            else if (morseJS[char] === undefined) {
                reject("Error: character does not exist");
                return;
            }
            else {
                result.push(morseJS[char]);
            }
        }

        resolve(result);
    });
}


function joinWords(morseTranslation) {

    let result = morseTranslation.join("\n");

    let output = document.createElement("div");

    output.innerText = result;

    document.body.appendChild(output);
}


toJs(morse)
    .then(morseJS => toMorse(morseJS))
    .then(morseTranslation => joinWords(morseTranslation))
    .catch(error => console.log(error));
