const details = {
  my: 'name',
  is: 'Rudolf',
  the: 'reindeer'
}

let result = "";

for (let detail in details) {
    result += detail + " " + details[detail] + " ";
}

console.log(result);