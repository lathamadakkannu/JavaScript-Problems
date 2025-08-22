// Get input from user
let a = parseInt(prompt("Enter a number:"), 10);

// Function to check odd or even
const oddOrEven = (num) => (num % 2 === 0 ? "Even number" : "Odd number");

// Display result
document.getElementById("result").textContent = 
  `The given number ${a} is: ${oddOrEven(a)}`;
