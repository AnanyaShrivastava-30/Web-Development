// 1. Arithematic Operators 
let a = 10;
let b = 5;
console.log("a =", a, "& b =", b);
console.log("a+b =", a+b);
console.log("a-b =", a-b);
console.log("a*b =", a*b);
console.log("a/b =", a/b);
console.log("a%b =", a%b);
console.log("a**b =", a**b);

// Unary Operators
a++;
console.log("a =", a)
b--;
console.log("b =", b)

console.log("--a =", --a);
console.log("a =", a)
console.log("++b =", ++b);
console.log("b =", b)

// Assignment Operators
{
    let a = 2;
    let b = 3;
    console.log("a = ", a);
    console.log("b = ", b);

    a += 4;
    console.log(a);

    b -= 1;
    console.log(b);

    // 1. +=  a+=2 means a = a+2
    // 2. -=  a-=2 means a = a-2
    // 3. *=  a*=2 means a = a*2
    // 4. /=  a/=2 means a = a/2
    // 5. %=  a%=2 means a = a%2
    // 6. **=  a**=2 means a = a**2
}

// Comparison Operators
{
    let a = 5;
    let b = 7;
    let c = "7";

    console.log(a, b, c);
    
    console.log("a == b", a == b);
    console.log("a != b", a != b);
    console.log("b == c", b == c); // here c is a string and b is a number   
    console.log("b === c", b === c); // here it will check type also so string is comapared to the no which is false
    console.log("b !== c", b !== c);
    console.log("a > b", a > b);
    console.log("a >= b", a >= b);
    console.log("a < b", a < b);
    console.log("b <= c", b <= c);
}

//Logical Operators 
{
    let a = 50;
    let b = 20;

    let cond1 = a < b;
    let cond2 = a > b;
    console.log("cond1 && cond2", cond1 && cond2);
    console.log("cond1 || cond2", cond1 || cond2);
    console.log("!(a>b)", !(a>b)); // false
}

// Conditional Statements
// If statements
{
    let age = 20;
    if(age >= 18) {
        console.log("You can vote");
    }
}

// If-else Statements
{
    let mode = "dark";
    let color;

    if(mode === "dark") {
        color = "black";
    }
    else {
        color = "white";
    }
    console.log(color);
}

// Even-Odd
{
    let num = 10;
    if(num%2 === 0){
        console.log("Num is even");
    }
    else{
        console.log("num is odd");
    }
}

// Else-if statements
{
    let mode = "dark";
    let color;

    if(mode === "dark") {
        color = "black";
    }
    else if(mode === "light") {
        color = "white";

    }
    else{
        color = "pink";
    }
    console.log(color);
}

// Ternary Operator
{
    let marks = 80;
    let result = marks>=30 ? "pass" : "fail";
    // let result = marks>=30 ? console.log("Pass") : console.log("Fail");
    console.log(result); 
}

// Switch case 
// not commonly used in js