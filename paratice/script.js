let amount = Number(prompt("what is the final amount ?"))

if(amount > 0 && amount <= 1000) {
    console.log(amount);
}else if(amount > 5000 && amount <= 7000) {
    console.log(amount - Math.floor((5*amount)/100));
