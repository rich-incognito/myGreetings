/* 
INCOGNITO, Rich Cristoff C.
WD - 303
JULY 24, 2026
2190-6WCSERVER
*/

// 2.a
function add(a, b) {
  return a + b;
}

// 2.b
function subtract(a, b) {
  return a - b;
}

// 2.c
function multiply(a, b) {
  return a * b;
}

// 2.d
function divide(a, b) {
  if (b === 0) {
      throw new Error("Cannot divide by zero");
  }
  return a / b;
}

// 2. Use module.exports
module.exports = {
  add,
  subtract,
  multiply,
  divide
};