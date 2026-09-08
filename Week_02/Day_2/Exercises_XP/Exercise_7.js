const names = ["Jack", "Philip", "Sarah", "Amanda", "Bernard", "Kyle"];
names.sort();

let result = "";

for (let name of names) {
    result += name[0]
}

console.log(result);
