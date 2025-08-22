// Prompt user for a number
const num = parseFloat(prompt("Enter a number:"));


const square = n => n * n;

document.getElementById("result").textContent = `The square of ${num} is: ${square(num)}`;

