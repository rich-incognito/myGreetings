/* 
INCOGNITO, Rich Cristoff C.
WD - 303
JULY 24, 2026
2190-6WCSERVER
*/

// 4. import the locally created functions from calculation.js.
const { add, subtract, multiply, divide } = require('./calculation');

// Employee details
const ratePerHour = 300;
const hoursPerDay = 4;
const daysWorked = 6;

// Fixed deductions
const sssDeduction = 1200;
const pagIbigDeduction = 300;
const philHealthDeduction = 400;

// Gross Income
// Total Hours = 4 hours/day * 6 days
const totalHours = multiply(hoursPerDay, daysWorked); 
// Gross Income = Total Hours * 300 rate
const grossIncome = multiply(totalHours, ratePerHour); 

// Tax (10% of Gross Income)
const taxRate = divide(10, 100); 
const taxAmount = multiply(grossIncome, taxRate);

// Total Deductions
const tempSum1 = add(taxAmount, sssDeduction);
const tempSum2 = add(tempSum1, pagIbigDeduction);
const totalDeductions = add(tempSum2, philHealthDeduction);

// Net Salary (Gross Income - Total Deductions)
const netSalary = subtract(grossIncome, totalDeductions);

// Log the results to the console
console.log(`The gross income is ${grossIncome}.`);
console.log(`Tax: ${taxAmount}`);
console.log(`SSS: ${sssDeduction}`);
console.log(`Pag-Ibig fund: ${pagIbigDeduction}`);
console.log(`PhilHealth: ${philHealthDeduction}`);
console.log(`Total deductions: ${totalDeductions}`);
console.log(`The net salary is ${netSalary}.`);