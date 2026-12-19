// ARRAYS
{
let marks = [96,75,83,66,48];
console.log(marks);
console.log(marks.length);//Property
console.log(typeof marks);
console.log(marks[0]);
marks[3] = 80;
console.log(marks);
}

// Looping over an array
{
let heroes = ["shaktiman", "superman", "batman", "superman", "ironman"];
for(idx = 0; idx < heroes.length; idx++) {
    console.log(heroes[idx]);
    // console.log(heroes[4]);
}
}

// for-of
{
    let cities = ["Indore", "Bhopal", "Gwalior", "Ujjain", "Devas", "Sagar", "Jabalpur", "Damoh"];
    for(let city of cities) {
        console.log(city.toUpperCase());
    }
}

// Array methds
// Push
{
let food = ["Noodles", "Chips", "Momos", "Manchurian", "chilli Potato"];
console.log(food);
food.push("Fried Rice");
console.log(food);
deletedItem = food.pop();
console.log(food);
console.log(deletedItem);
console.log(food.toString());
food.unshift("chilli Paneer");
console.log(food);
food.shift();
console.log(food);
}

// concat
{
    let fruits = ["apple", "mango", "grapes", "banana",];
    let vegies = ["potato", "tomato", "onion", "garlic"];
    let combine = fruits.concat(vegies);
    console.log(combine);
    console.log(fruits.slice(1,4));
    // console.log(`${fruits} and ${vegies}`);
}

// Splice
{
    let num = [1,2,3,4,5,6,7,8];
    console.log(num);
    num.splice(1,0,10,20,30);
    console.log(num);
    // delete arr.splice(1,2,10,20);
    // only delete arr.splice(1,3);
    // replace arr.splice(1,1,30);
}

// <<--PRACTICE-->
{
    let companies = ["Bloomberg", "Microsoft", "Uber", "Google","IBM", "Netflix"];
    console.log(companies);
    companies.shift();
    console.log(companies);
    companies.splice(1,1,"OLA");
    console.log(companies);
    companies.push("Amazon");
    console.log(companies);

}