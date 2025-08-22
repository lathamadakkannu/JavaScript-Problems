let n = parseInt(prompt("Enter a number:"), 10);

let sum = 0;
let expression = "";

for (let i = 1; i <= n; i++) {
  sum += i;
  expression += i;
  if (i < n) {
    expression += " + ";
  }
}

// Show the full expression
document.getElementById("expression").textContent = `${expression} = ${sum}`;

// Show the total on next line
document.getElementById("total").textContent = `Total = ${sum}`;
