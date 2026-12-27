function first() {
    console.log("Hello World !");
}
function sec(msg) {
    console.log(msg);
}
first();
sec("Argument");

// Function -> 2 no sum
function sum(a,b) {
    console.log(a+b);
}
sum(1,2);

// second 
{
    function sum(x,y) {
        s = x + y;
        return s;
    }
    let val = sum(5,5);
    console.log(val);
}

// Sum function in ARROW FUNCTION :
const arrowSum = (a,b) => {
    console.log(a+b);
}
arrowSum(5,5);

// Multiplication ARROW FUNCTION :
const arrowMul = (x,y) => {
    console.log(x*y);
}
arrowMul(3,4);

// Print
const printh = () => {
    console.log("hello");
}
printh();
// can also write in single line
const printhi = () => console.log("hiii");
printhi();

// Count vowel
function countVowel (str) {
    let count = 0;
    for(const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
        // console.log(char);
    }
    console.log(count);
}
countVowel("ananya");

// by arrow function VOWEL COUNT
const countVow = (str) => {
    let count = 0;
    for (const char of str) {
        if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    console.log(count);
}
countVow("i am heheheh");

// --METHOD--
// function in JS can be pass as parameters
function abc(num) {
    console.log("Hii");
}

function myFunc(abc) {
    return abc;
}

// <<--FOR EACH LOOP-->>
let arr = [1,2,3,4,5];

arr.forEach(function printVal(val) {
    console.log(val);
})

// In form of arrow function
arr.forEach((val, idx, arr) => {
    console.log(val, idx, arr);
})

// Print square of each value in array
let array = [2,4,6,8,10];

array.forEach((val) => {
    console.log(val**2);
})

// ANOTHER METHOD TO CALCULATE SQUARE 
let num = [12,34,22,69,39];

let squ = (num) => {
    console.log(num*num);
}

num.forEach(squ);