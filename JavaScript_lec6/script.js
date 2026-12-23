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