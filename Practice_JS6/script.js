// Find the average marks of the entire class
// let marks = [85,97,44,37,76,60];
// let sum = 0;
// for(i=0; i<marks.length; i++) {
//     sum = sum + marks[i];
// }
// console.log(sum);

// let avg = sum/marks.length;
// console.log(avg);

// By for-off

let marks = [85,97,44,37,76,60];
let sum = 0;
for(let no of marks) {
    sum = sum + no;
}
console.log(sum);

let avg = sum/marks.length;
console.log(`average marks of the class is ${avg}`);

// Discount value
{
    let price = [250,645,300,900,50];
    for(i=0; i<price.length; i++) {
        let offer = price[i]/10;
        price[i] = price[i] - offer;
    }
    console.log(`price after offer will be ${price} \n`);
}

// By for-off
// {
//     let items = [250,645,300,900,50];
//     let i = 0;
//     for (let val of items ) {
//         let offer = items[i] / 10;
//         items[i] -= offer;
//         console.log(`value after offer ${items}`);
//         i++;
//     }
// }