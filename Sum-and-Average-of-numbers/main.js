// Get input from user
let start = parseInt(prompt("Enter the starting number:"), 10);
let n = parseInt(prompt("Enter how many numbers:"), 10);

let sum = 0;
let numbersDiv = document.getElementById("numbers");

// Display each number and calculate sum
for (let i = start; i < start + n; i++) {
  numbersDiv.innerHTML += i + "<br>";
  sum += i;
}

// Calculate average
let average = sum / n;

// Display sum and average
document.getElementById("result").innerHTML =
  `The sum of the given numbers is: ${sum}<br>
   The average of the given numbers is: ${average.toFixed(2)}`;
