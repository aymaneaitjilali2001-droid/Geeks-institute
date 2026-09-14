const gameInfo = [
 {
   username: "john",
   team: "red",
   score: 5,
   items: ["ball", "book", "pen"]
 },
 {
   username: "becky",
   team: "blue",
   score: 10,
   items: ["tape", "backpack", "pen"]
 },
 {
   username: "susy",
   team: "red",
   score: 55,
   items: ["ball", "eraser", "pen"]
 },
 {
   username: "tyson",
   team: "green",
   score: 1,
   items: ["book", "pen"]
 },
];

const usernames = [];

gameInfo.forEach((element) => {
    usernames.push(element.username + "!");
});
const winners = []
gameInfo.forEach((element) => {
    if (element.score>5){
    winners.push(element);
    }
    
});
console.log(usernames);
console.log(winners)
function searche (username){
    let user=gameInfo.filter((element)=>element.username==username)
    console.log("user",user)
    if(user){
        console.log(`The total score is ${user[0].score}`)
    }
}
searche("susy")