// Create your object here
const cart = {
    customerName: 'Alex',
    totalPrice: 0,
    itemCount: 0
};

const items = ['apples', 'bananas', 'cherries'];
console.log(cart);

cart.items = items;
cart.totalPrice = 99.99
cart.itemCount = 3
delete cart.customerName;

console.log(cart);