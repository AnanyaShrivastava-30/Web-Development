// For loop 
// 1 to 5 print
for (let count = 1; count <= 5; count++) {
    console.log("Hello!!");
}
// Calculate sum of first n numbers
let sum = 0;
for(let i = 1; i <= 5; i++) {
    sum = sum + i;
}
console.log("sum is", sum);

// While loop
// 1 to 5 print
let i = 1;
while(i <= 10) {
    console.log("Hehe");
    i++;
}

// Do while loop
// print
let j = 1;
do {
    console.log("Haha");
    j++;
} while( j <= 7);

let k = 20;
do {
    console.log("hi");
    k++;
}while(k <= 10);

// for-of loop
// Characters print
{
let str = "Ananya";
for(let i of str) {
    console.log("i =", i);
}
}

//Length of string
{
let str = "JavaScript";
let size = 0;

for(let i of str) {
    // console.log("i =", i);
    size++;
}
console.log("size is", size);
}

// For-in loop
// 
{
let Student = {
    fullName : "Raechal",
    age : 20, 
    cgpa : 8.2,
    isPass : true
};
for(let key in Student) {
    console.log(key, "value =", Student[key]);
}
}