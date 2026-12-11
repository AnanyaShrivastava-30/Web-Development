// Guess the number game

let gameNum = 30;
let userNum = prompt("Guess the number:");
console.log(userNum);

while(userNum != gameNum) {
    userNum = prompt("You guessed the wrong number. Enter the number again:");
}

console.log("Congratulations! You guessed the right number.");