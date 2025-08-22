let intervalId; // store interval ID

// Utility for showing result on page and console
function showResult(label, value) {
  console.log(`${label}:`, value);
  document.getElementById("output").innerHTML += `<strong>${label}</strong> ${value}<br>`;
}

// Function to generate random number
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Start generating random numbers
function startRandom() {
  let min = parseInt(prompt("Enter minimum value:"), 10);
  let max = parseInt(prompt("Enter maximum value:"), 10);

  if (isNaN(min) || isNaN(max) || min >= max) {
    alert("❌ Please enter valid numbers (min < max).");
    return;
  }

  // Clear previous output
  document.getElementById("output").innerHTML = "";

  // Start loop
  intervalId = setInterval(() => {
    showResult("Random Number", getRandomInt(min, max));
  }, 1000);
}

// Stop generating random numbers
function stopRandom() {
  clearInterval(intervalId);
  showResult("✅ Stopped", "");
}
