// Step 5 — Smart Calculator
// Combines a Function Declaration (hoisted) with Function Expressions (not callable before initialization).

const calculatorName = "Smart Calculator"; // const: never reassigned
let firstNumber = 20;                       // let: inputs may change
let secondNumber = 10;

// Requirement 6: addition is called BEFORE its declaration.
// This works because function declarations are fully hoisted (name + body).
var additionResult = add(firstNumber, secondNumber); // var: at least one result

// Requirement 2: function expressions stored in const.
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) {
    return "Error: Cannot divide by zero";
  }
  return a / b;
};

// Requirement 7: function expressions are called only AFTER initialization.
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Division-by-zero test
console.log("Division by zero test (20 / 0):", divide(firstNumber, 0));

// Requirement 1: one Function Declaration for addition (placed below its call on purpose).
function add(a, b) {
  return a + b;
}
