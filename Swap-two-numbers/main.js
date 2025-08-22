// Get input from user
let n1 = prompt("Enter the first value:");
let n2 = prompt("Enter the second value:");

// Show values before swapping
document.getElementById("before").textContent = `Before swapping: ${n1}, ${n2}`;

// Function to swap two values
const swap = (a, b) => [b, a];

// Swap the values
[n1, n2] = swap(n1, n2);

// Show values after swapping
document.getElementById("after").textContent = `After swapping: ${n1}, ${n2}`;
