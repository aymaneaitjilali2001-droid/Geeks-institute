let sentence = "his dinner is bad !";

let wordNot = sentence.indexOf("not");
let wordBad = sentence.indexOf("bad");

if (wordNot < wordBad && wordNot!=-1) {
    sentence = sentence.slice(0, wordNot) + "good" + sentence.slice(wordBad + 3);
    console.log(sentence);
}

else {
   console.log(sentence); 
}

