const readlineSync = require("readline-sync");

// Ask user for a word 
let word = readlineSync.question("Enter a word: ");

// Ask for an index number
let index = readlineSync.questionInt("Enter an index number: ");

// Access the character using bracket notation
let character = word[index];

// Print the result
console.log("The character at index " + index + " is: " + character);
