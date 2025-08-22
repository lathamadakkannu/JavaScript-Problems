// Generate a random integer between 1 and 10
const randomNumber = Math.floor(Math.random() * 10) + 1;

// Prompt user for a guess
const userGuess = parseInt(prompt("Guess a number between 1 and 10:"), 10);

// Function to check the guess
const checkGuess = (guess, actual) => {
  return guess === actual ? "Good Work! 🎉" : `Not Matched. The correct number was ${actual}`;
};

// Display result
document.getElementById("result").textContent = checkGuess(userGuess, randomNumber);
