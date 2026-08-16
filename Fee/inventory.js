let inventory = [
    {
        id: 101,
        name: "Laptop",
        price: 50000,
        quantity: 5
    },
    {
        id: 102,
        name: "Mouse",
        price: 800,
        quantity: 20
    },
    {
        id: 103,
        name: "Keyboard",
        price: 1500,
        quantity: 10
    }
];
function displayInventory() {
    inventory.forEach(function(product) {
        console.log(
            product.id +
            " | " +
            product.name +
            " | ₹" +
            product.price +
            " | Stock: " +
            product.quantity
        );
    });
}
function addProduct(id, name, price, quantity) {
    inventory.push({
        id: id,
        name: name,
        price: price,
        quantity: quantity
    });
}
function findProduct(id) {
    return inventory.find(function(product) {
        return product.id === id;
    });
}

function sellProduct(id, amount) {
    let product = findProduct(id);

    if (!product) {
        console.log("Product not found");
        return;
    }

    if (product.quantity < amount) {
        console.log("Not enough stock");
        return;
    }

    product.quantity -= amount;
    console.log("Sale successful");
}
function checkLowStock() {
    inventory.forEach(function(product) {
        if (product.quantity < 5) {
            console.log(product.name + " is low on stock");
        }
    });
}
console.log("---- INVENTORY ----");
displayInventory();

console.log("---- ADD PRODUCT ----");
addProduct(104, "Monitor", 12000, 7);
displayInventory();

console.log("---- SELL PRODUCT ----");
sellProduct(102, 3);
displayInventory();

console.log("---- LOW STOCK ----");
checkLowStock();