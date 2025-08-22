// Get input from user
let a = prompt("Enter the first number:");
let b = prompt("Enter the second number:");


let message = (a === b) 
  ? `Numbers are equal: ${a} and ${b}` 
  : `Numbers are not equal: ${a} and ${b}`;


document.getElementById("result").textContent = message;
