let str1 = "Ananya";
let str2 = 'Shrivastava';

console.log(str1.length);
console.log(str1[0]);

// Template Literals

let specialString = `This is a template literal.`;
console.log(specialString);

// Example
{
    let obj = {
        name : "Pen",
        price : 10
    };
    console.log("The price of", obj.name, "is", obj.price, "rupees."); 
    // to make it easy template literals are used which combine string 
    let output = `The cost of ${obj.name} is ${obj.price} rupees.`;
    console.log(output);
}

console.log("Hello \nWorld");

// String Methods in JS
{
    let str = "annyeonghaseyo";
    console.log(str);

    let newStr = str.toUpperCase();
    console.log(newStr);
}

// trim
{
    let str = "      Hello  World !!     ";
    console.log(str.trim());
}

// Slice
{
    let str = "0123456789";
    console.log(str.slice(3,6));
}

// Concat
{
    let str1 = "Dugga";
    let str2 = "Duggi";

    let newStr = str1.concat(str2);
    console.log(newStr);
}

// Replace
{
    let str = "Wine";
    console.log(str);
    console.log(str.replace("W","M"));
}

// Index
{
    let str = "Empress";
    console.log(str);
    console.log(str.charAt(4));
}