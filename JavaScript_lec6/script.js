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