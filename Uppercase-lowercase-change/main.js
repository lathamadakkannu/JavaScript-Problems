// Get a word from the user
const word = prompt("Enter a word:");

// Get the output container
const output = document.getElementById('output');

// Validate input
if (!word) {
    output.innerHTML = "Please enter a valid word.";
} else {
    let result;

    // Check if all letters are uppercase
    if (word === word.toUpperCase()) {
        result = word.toLowerCase();
    } else {
        result = word.toUpperCase();
    }

    // Display results
    output.innerHTML = `Original word: ${word}<br>`;
    output.innerHTML += `Converted word: ${result}`;
}
