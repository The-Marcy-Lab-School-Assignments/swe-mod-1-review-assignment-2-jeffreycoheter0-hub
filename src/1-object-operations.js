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

const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);