const prompt = require("prompt-sync")();

const store = "seven eleven";

let item1 = "chips";
let item2 = "monster";

let items = ["chocolate", "energy drink"];
let prices = [34, 234];

console.log(items, prices);
console.log(items.length);

items.push("nutella", "tofu");
prices.push(500, 90);

console.log(items);

console.log("Billing System");
console.log();

console.log("srNo.\titems\t\tprice");

for (let i = 0; i < items.length; i++) {
    console.log((i + 1) + "\t" + items[i] + "\t\t" + prices[i]);
}

console.log();

let srNo = Number(prompt("Enter item no.: "));
let quantity = Number(prompt("Enter quantity: "));

let selectedPrice = prices[srNo - 1];

let cost = selectedPrice * quantity;

let discount = 0;

if (cost >= 5000) {
    discount = cost * 0.05;
} 
else if (cost >= 2000) {
    discount = cost * 0.02;
} 
else {
    discount = cost * 0.01;
}

console.log();
console.log("Cost: ", cost);
console.log("Discount: ", discount);
console.log("Final Bill: ", cost - discount);