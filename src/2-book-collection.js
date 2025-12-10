const bookInventory = {
  "The Bluest Eye": 3,
  "Beloved": 5,
  "Homegoing": 2,
  "The Vanishing Half": 4,
  "Between the World and Me": 1
};

// Part A: Use Object.keys() and a for loop to print each book and its availability in this format:
// "The Bluest Eye: 3 copies available"
// "Beloved: 5 copies available"
// etc...

const copiesAvailable = (object) => {
  Object.keys(object).forEach(key => {
    console.log(`${key}: ${object[key]} copies available`);
  });
};

copiesAvailable(bookInventory);

// Part B: Calculate and log the total number of books across all titles (should be 15)
// Hint: You'll need a variable to keep track of the running total as you loop through the keys

const totalBooks = (object) => {
  let total = 0;
  Object.values(object).forEach(value => {
    total += value;
  });
  console.log(`There are a total of ${total} books`);
};

totalBooks(bookInventory);