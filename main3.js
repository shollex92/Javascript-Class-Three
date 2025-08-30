// COMPARISON OPERATORS
// They are used to compare two values, they return a boolean value (true or false) based on the comparison.

// Examples of Comparison Operators include:

// 1.   EQUAL TO (==)
// checks for value match

let color = 'red';
color = 'green';

console.log(color == 'green');          


// 2.   NOT EQUAL TO (!=)
console.log(color != 'green');
console.log(color != 'blue');



// 3.   STRICT EQUAL TO (===)
// checks for both value and data types, strict equals to.

console.log(color === 'green');

// 4.   STRICT NOT EQUAL TO (!==)

console.log(color !== 'blue');




let num = 10;
let num2 = '10';
let num3 = 15;

// 5.   GREATER THAN (>)

console.log(num > num2);        // false
console.log(num3 > num);        // true


// 6.   LESS THAN (<)

console.log(num < num2);        // false
console.log(num < num3);        // true


// 7.   GREATER THAN OR EQUAL TO (>=)

console.log(num >= num2);       // true
console.log(num3 >= num);       // true


// 8.   LESS THAN OR EQUAL TO (<=)

console.log(num <= num3);       // true
console.log(num2 <= num);       // true



// LOGICAL OPERATORS -- They are used to combine multiple conditions. They also return a boolean value (true or false).
// Examples of logical operators include:

// 1.   LOGICAL AND (&&) -- both sides must be true before you can get a return of true.

console.log(true && true);          // true
console.log(true && false);         // false
console.log(false && true);         // false
console.log(false && false);        // false

// 2.   LOGICAL OR (||) -- when either side is true, it returns true.

console.log(true || true);          // true
console.log(true || false);         // true
console.log(false || true);         // true
console.log(false || false);        // false

// Combination of logical AND (&&) and logical OR (||)

console.log(true && true || false && true);         // true
console.log(false > true && false || true > 1);     // false
console.log(2 > false && false || true || false >= 0);      // true



// TERNARY OPERATOR -- is a shorthand way of writing an if-else statement
// It takes operands 
// The syntax is: condition ? expressionIfTrue : expressionIfFalse

let age = 18;
let oldEnough;
console.log(oldEnough);

oldEnough = age >= 18 ? "she's old enough to vote" : "she's not old enough!";
console.log(oldEnough);

oldEnough = age > 17 ? "he's old enough to drive" : "he's not old enough";
console.log(oldEnough);



// CONDITIONAL STATEMENTS -- are used to perform different actions based on different conditions
// They include if statements, switch statements, and more

if (age > 18) {
    console.log("she's old enough to vote");
} else if (age >= 18) {
    console.log("she's an adult");   
} else {
    console.log("she's not old enough");
}

// another example


let myName = 'Joe';

if (myName == 'joe') {
    alert('yes, I am Joe');    
} else if (myName == 'Joe') {
    alert('yes, I am job');
} else {
    alert('I am not job, neither am I joe')
}

