function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero");
    }
    return a / b;
}

module.exports = { add, subtract, multiply, divide };

console.log("Module loaded");


const fs = require("fs");
fs.writeFile("file1.txt", "hello write",utf-8, (err) => {
    if (err) throw err;
    console.log("File created and data written");
});
