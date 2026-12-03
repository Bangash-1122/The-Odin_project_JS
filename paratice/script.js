// Range of amount is 0 to 1000, 5000 to 7000, 7000 to 9000, and greater than 9000.


// let amount = Number(prompt("what is the final amount ?"))

// if(amount > 0 && amount <= 1000) {
//     console.log(amount);
// }else if(amount > 5000 && amount <= 7000) {
//     console.log(amount - Math.floor((5*amount)/100));
// }else if(amount > 7000 && amount <= 9000) {
//     console.log(amount - Math.floor((10*amount)/100));
// }else if(amount > 9000) {
//     console.log(amount - Math.floor((20*amount)/100));
// }else {
//     console.log("invalid amount");
// }

let amount = Number(prompt("what is the final amount ?"))
let discount = 0;
if(amount > 0 && amount <= 1000) {
    discount = 0;
}else if(amount > 5000 && amount <= 7000) {
    discount = 5;
}else if(amount > 7000 && amount <= 9000) {
    discount = 10;
}else if(amount > 9000) {
    discount = 20;
}
console.log(amount - Math.floor((discount*amount)/100));

// and the output is the final amount after applying the discount based on the specified ranges.
