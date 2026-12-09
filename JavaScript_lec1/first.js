console.log("Hello World");
console.log("Ananya Shrivastava")
name = "Aanya";
console.log(name);
fullName = "Geetanjali";
console.log(fullName);
x=null;
console.log(x);
y=undefined;
console.log(y);
// Boolean values - 1. true 2. false
isfollow = true;
console.log(isfollow);
// keywords before variable 
// let, const, var 

{
    let a = 10;
    console.log(a);
}

const v = 100;
console.log(v);

{
    let x = BigInt("2006");
    console.log(x);
    let y = Symbol("hehe!!!!!");
    console.log(y);
}

const student = {
    fullName : "Aaradhya Shrivastava" ,
    age : 15,
    isPass : true
};

student["age"] = student["age"] + 1;
console.log(student.fullName);
console.log(student["isPass"]);

