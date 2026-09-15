function makeAllCaps(arr) {
    return new Promise((resolve, reject) => {

        for (let x of arr) {
            if (typeof x !== "string") {
                reject("Error");
                return;
            }
        }

        resolve(arr.map(x => x.toUpperCase()));
    });
}
function sortWords(arr) {
    let newarry=arr.map(x => x.toUpperCase())
    return new Promise((resolve,reject)=>{
        if(newarry.length>4){
            resolve(arr.map(x => x.split("").sort().join("")));

        }
        else{
            reject("Error");

        }

    })
}
makeAllCaps([1, "pear", "banana"])
      .then((arr) => sortWords(arr))
      .then((result) => console.log(result))
      .catch(error => console.log(error))

makeAllCaps(["apple", "pear", "banana"])
      .then((arr) => sortWords(arr))
      .then((result) => console.log(result))
      .catch(error => console.log(error))

makeAllCaps(["apple", "pear", "banana", "melon", "kiwi"])
      .then((arr) => sortWords(arr))
      .then((result) => console.log(result)) //["APPLE","BANANA", "KIWI", "MELON", "PEAR"]
      .catch(error => console.log(error))