let result=""
for (let i = 0; i < 6; i++) {
    result+="*"
    console.log(result);
}
console.log("__________________________________________________")
for (let i = 1; i <= 6; i++) {
    let result = "";

    for (let j = 1; j <= i; j++) {
        result += "*";
    }

    console.log(result);
}