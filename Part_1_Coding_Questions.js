// ==============================================
// Assignment 1 — JavaScript Fundamentals
// ==============================================

// ==============================================
// Part 1 => Coding Questions
// ==============================================

// Q-1
const result = Number("123") + 7;
console.log(result);
// ==============================================

// Q-2
const value = 0;
const result1 = !value ? "Invalid" : value;
console.log(result);
// ==============================================

// Q-3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}
// ==============================================

// Q-4
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens);
// ==============================================

// Q-5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged);
// ==============================================

// Q-6
function getDayOfWeek(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
  }
}
console.log(getDayOfWeek(2));
// ==============================================

// Q-7
const strings = ["a", "ab", "abc"];
const lengths = strings.map(str => str.length);
console.log(lengths);
// ==============================================

// Q-8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
}
console.log(checkDivisible(15));
// ==============================================

// Q-9
const square = num => num * num;
console.log(square(5)); // 25
// ==============================================

// Q-10
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
console.log(formatPerson({ name: "John", age: 25 }));
// ==============================================

// Q-11
function sum(...nums) {
  return nums.reduce((acc, num) => acc + num, 0);
}
console.log(sum(1, 2, 3, 4, 5));
// ==============================================

// Q-12
function waitAndResolve() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
waitAndResolve().then(msg => console.log(msg));
// ==============================================

// Q-13
function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([1, 3, 7, 2, 4]));
// ==============================================

// Q-14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));
// ==============================================

// Q-15
function splitString(str) {
  return str.split(" ");
}
console.log(splitString("The quick brown fox"));
// ==============================================