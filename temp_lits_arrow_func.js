// TODO 1: Multiline string using template literals
let name = "Okuhle";
let course = "Software Development";
let city = "Cape Town";
let intro = `Hello, my name is Okuhle.
I study Sports Management.
I live in Cape Town.`;
console.log(intro);
// TODO 2: Function that uses template literals for HTML generation
function createProfileCard(name, age, hobby) {
    return `
        <div class="profile-card">
            <h2>Okuhle</h2>
            <p>Age: 19</p>
            <p>Hobby: Writing</p>
        </div>
    `;
}
console.log(createProfileCard("Okuhle", 19, "Coding"));
console.log(createProfileCard("Lerato", 21, "Music"));
// TODO 3: Convert regular functions to arrow functions
// Regular function:
function add(a, b) {
    return a + b;
}
// Arrow function version:
const addArrow = (a, b) => a + b;
// Regular function:
function multiply(a, b) {
    return a * b;
}
// Arrow function version:
const multiplyArrow = (a, b) => a * b;
// Regular function:
function greetUser(userName) {
    return `Hello, ${userName}!`;
}
// Arrow function version:
const greetUserArrow = (userName) => `Hello, ${userName}!`;
console.log(add(5, 3));
console.log(addArrow(5, 3));
console.log(multiply(4, 6));
console.log(multiplyArrow(4, 6));
console.log(greetUser("Okuhle"));
console.log(greetUserArrow("Okuhle"));
// TODO 4: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5];
// map - make a new array by changing each item
let doubled = numbers.map((num) => num * 2);
console.log(doubled); // [ 2, 4, 6, 8, 10 ]
// filter - keep only the ones that pass the test
let evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log(evenNumbers); // [ 2, 4 ]
// reduce - squish the whole array into one value
let total = numbers.reduce((sum, num) => sum + num, 0);
console.log(total); // 15
// forEach - do something for each item, no new array
numbers.forEach((num) => console.log(`Number: ${num}`));
