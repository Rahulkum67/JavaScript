# JavaScript Practical Challenge — Smart Calculator

All outputs and error messages below came from running the code in Node.js.

---

## Step 1 — Function Declarations

```js
const sum = add(20, 10);
const difference = subtract(20, 10);
const product = multiply(20, 10);
const quotient = divide(20, 10);

console.log("Addition:", sum);
console.log("Subtraction:", difference);
console.log("Multiplication:", product);
console.log("Division:", quotient);

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }
```

**Prediction:** It works even though the calls come before the declarations.

**Observed output:**
```
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

**Why it works:** Before running any code, the JavaScript engine does a *creation phase* where it scans the scope and registers every declaration. That is **hoisting**. Function declarations are **fully hoisted**: both the name *and* the whole function body are stored in memory before line 1 runs, so you can call them from anywhere in their scope.

---

## Step 2 — Function Expressions

### 2a. Calling before initialization

```js
console.log("Addition:", add(20, 10));
const add = function (a, b) { return a + b; };
```

**Prediction:** Error. `add` is a `const` variable that hasn't been given a value yet.

**Observed error:**
```
ReferenceError: Cannot access 'add' before initialization
```
(Execution stops at the first failing call, so the same error would happen for `subtract`, `multiply` and `divide` if each were tested on its own.)

### 2b. Calls moved below the initializations

```js
const add = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };
const divide = function (a, b) { return a / b; };

console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));
```

**Observed output:**
```
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
```

### Why this differs from Step 1

- A function expression is just **a value assigned to a variable**. Only the *variable* gets hoisted, not the function.
- `add` is declared with `const`, so the engine knows the name exists but leaves it **uninitialized**. It sits in the **Temporal Dead Zone** until the line `const add = ...` runs.
- Touching a variable that's in the TDZ throws a **ReferenceError**.

**Extra experiment: the same thing with `var`**
```js
console.log(typeof addVar);   // undefined
addVar(1, 2);                 // TypeError: addVar is not a function
var addVar = function (a, b) { return a + b; };
```
With `var`, the variable is hoisted and set to `undefined`, so you get a **TypeError** (you're calling `undefined` as if it were a function) instead of a ReferenceError.

---

## Step 3 — var, let and const

```js
var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);
console.log(result1, result2, result3);   // 30 10 200
```

| Experiment | Code | Result |
|---|---|---|
| Redeclare var | `var result1 = 99;` | ✅ Allowed (prints 99) |
| Redeclare let | `let result2 = 2;` | ❌ `SyntaxError: Identifier 'result2' has already been declared` |
| Redeclare const | `const result3 = 2;` | ❌ `SyntaxError: Identifier 'result3' has already been declared` |
| Reassign var | `result1 = 1;` | ✅ Allowed |
| Reassign let | `result2 = 2;` | ✅ Allowed |
| Reassign const | `result3 = 3;` | ❌ `TypeError: Assignment to constant variable.` |

Note: redeclaring with `let`/`const` is a **SyntaxError**, so the engine rejects the whole file before running anything. Each redeclaration test had to go in its own file.

### Comparison table

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Redeclare in same scope | Yes | No (SyntaxError) | No (SyntaxError) |
| Reassign | Yes | Yes | No (TypeError) |
| Access before initialization | Yes, gives `undefined` | No (ReferenceError, TDZ) | No (ReferenceError, TDZ) |
| Hoisted? | Yes, initialized to `undefined` | Yes, but left uninitialized (TDZ) | Yes, but left uninitialized (TDZ) |
| Scope | Function | Block | Block |

---

## Step 4 — Variable Hoisting & TDZ

| Experiment | Code | Prediction | Observed |
|---|---|---|---|
| A | `console.log(x); var x = 100;` | `undefined` | `undefined` |
| B | `console.log(y); let y = 200;` | ReferenceError | `ReferenceError: Cannot access 'y' before initialization` |
| C | `console.log(z); const z = 300;` | ReferenceError | `ReferenceError: Cannot access 'z' before initialization` |

- **Prints `undefined`:** Experiment A (var)
- **Throws ReferenceError:** Experiments B (let) and C (const)

**Role of the TDZ:** The Temporal Dead Zone is the stretch of time from the start of a scope until a `let`/`const` declaration line actually runs. The variable exists during that time (it's hoisted), but it has no value, and any attempt to read or write it throws a ReferenceError. The TDZ exists to catch bugs where you use a variable before you meant to.

**Why var is different:** During the creation phase, `var` variables are hoisted *and immediately initialized to `undefined`*. Effectively, Experiment A runs like this:
```js
var x;            // hoisted, x = undefined
console.log(x);   // undefined
x = 100;
```
`let` and `const` are hoisted but **not initialized**, so there's no value to read and the engine throws instead of quietly giving you `undefined`.

---

## Step 5 — Final Smart Calculator

See `smart-calculator.js`.

```js
const calculatorName = "Smart Calculator";
let firstNumber = 20;
let secondNumber = 10;

var additionResult = add(firstNumber, secondNumber); // called before declaration

const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };
const divide = function (a, b) {
  if (b === 0) {
    return "Error: Cannot divide by zero";
  }
  return a / b;
};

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
console.log("Division by zero test (20 / 0):", divide(firstNumber, 0));

function add(a, b) {
  return a + b;
}
```

**Requirements checklist**

| # | Requirement | How it's met |
|---|---|---|
| 1 | Function Declaration for addition | `function add(a, b)` |
| 2 | Function Expressions with const | `subtract`, `multiply`, `divide` |
| 3 | Inputs stored with let | `firstNumber`, `secondNumber` |
| 4 | Calculator name with const | `calculatorName` |
| 5 | At least one result with var | `additionResult` |
| 6 | Addition called before declaration | `add()` is called on line 4, declared at the bottom |
| 7 | Expressions called after initialization | All calls come after the `const` lines |
| 8 | Clear labels | Every `console.log` has a label |
| 9 | Division by zero handled | `divide` checks `b === 0` |

**Observed output:**
```
Calculator: Smart Calculator
First Number: 20
Second Number: 10
Addition: 30
Subtraction: 10
Multiplication: 200
Division: 2
Division by zero test (20 / 0): Error: Cannot divide by zero
```

---

## Step 6 — Concept Check

**1. Function Declaration vs Function Expression**
A declaration is a standalone statement that starts with `function name() {}`. An expression creates a function as a *value* and assigns it to a variable (`const name = function() {}`). The practical difference is hoisting: you can call declarations before they appear in the code, but expressions only after the assignment has run.

**2. Why a Function Declaration can be called before its definition**
In the creation phase, the engine stores the entire function (name and body) in memory before any code runs. By the time line 1 executes, the function already exists.

**3. Are Function Expressions hoisted?**
The *function* is not hoisted. Only the *variable* holding it is, and what that variable looks like depends on the keyword:
- `const`/`let`: hoisted but uninitialized (TDZ), so an early call throws **ReferenceError**.
- `var`: hoisted and set to `undefined`, so an early call throws **TypeError: ... is not a function**.

**4. How hoisting differs for var, let and const**
All three get hoisted. `var` is initialized to `undefined` straight away. `let` and `const` stay uninitialized in the TDZ until their declaration line runs. `const` also has to be given a value at declaration and can't be reassigned afterwards.

**5. What is the Temporal Dead Zone?**
It's the period between entering a scope and reaching a `let`/`const` declaration. During that period the variable exists but can't be accessed, and doing so throws a ReferenceError.

**6. Why var gives undefined but let/const throw**
`var` gets a default value of `undefined` while hoisting, so there's always something to read. `let`/`const` get no value until their line runs, and the language deliberately throws an error rather than letting you read a variable that hasn't been set up yet.

**7. ReferenceError vs TypeError**
- **ReferenceError**: the engine can't get to the variable at all, either because it doesn't exist (`foo is not defined`) or because it's in the TDZ (`Cannot access 'add' before initialization`).
- **TypeError**: the variable exists, but you did something its value doesn't allow, like calling `undefined` as a function (`addVar is not a function`) or reassigning a `const` (`Assignment to constant variable`).
