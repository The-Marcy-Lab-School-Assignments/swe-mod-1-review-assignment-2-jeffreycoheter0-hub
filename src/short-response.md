# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

***Part A:***
What will be logged into the console is `songCount: 15`. `playlist2` uses the **reference** of `playlist1`, meaning the original object is **mutable**.

**Part B:**
I would use the method name `structuredClone`. It makes a **TRUE** copy of the object, not referencing the original.

**Corrected Code:**

```js
// fix this!
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = structuredClone(playlist1);
playlist2.songCount = 15;
console.log(playlist1.songCount);

// playlist1 will print: { name: "My Favorites", songCount: 10 }
// playlist2 will print : { name: "My Favorites", songCount: 15 }
```

---

## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true }
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

**1:**
I would use `filter()` to get an array of students who scored above 85. **Filter** creates an array of a given array that passes an argument.

**2:**
To update Destiny's grade to a 90, `find()` is a good method to use. When making the argument, you would check to see `if` a students name is **strict equal** to `"Destiny"`. And if the argument is **true**, then update `grade` to `90`.

**3:**
To calculate the average grade of all the students, `reduce()` is the perfect method. You can name the **accumulator** to "total", and the **currentValue** to "currGrade". Adding "currGrade.grade" to each total of "currGrade", starting value is set to "0".

**4:**
To create an array of strings, `map()` is a great method to use. Since you want to make a new format, map lets you completely modify the original array without mutating the original.

---

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```

### Response 3



---

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 }
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
    - What is the value of sum?
    - What is the value of order?
    - What gets returned?

### Response 4

**Part A:**
`grandTotal` will equal to `135`.

**Part B:**
The `0` at the end of the reduce method means the starting value in which the argument will run. It is important because without a starting value, the code will start from the first number in the array.

**Part C:**
In the first iteration of reduce, the value of the sum will equal to `0`. The value of `order` is `45`. And `sum` is changed to `45`, because `0 + 45 = 45`.