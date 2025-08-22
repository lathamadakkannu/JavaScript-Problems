let a = parseInt(prompt("Enter the first number:"));
let b = parseInt(prompt("Enter the second number:"));

// Function to generate numbers between a and b
function numbersBetween(x, y) {
  let nums = [];
  if (x < y) {
    for (let i = x + 1; i < y; i++) {
      nums.push(i);
    }
  } else if (x > y) {
    for (let i = x - 1; i > y; i--) {
      nums.push(i);
    }
  }
  return nums;
}


let numsArray = numbersBetween(a, b);


document.getElementById("result").textContent =
  `Numbers between ${a} and ${b}: ${numsArray.join(", ")}
Between numbers count: ${numsArray.length}`;

document.getElementById("result").style.whiteSpace = "pre-line";
