// Get string input from the user
const input = prompt("Enter a string (letters only):");

const output = document.getElementById('output');


if (!input) {
    output.innerHTML = "Please enter a valid string.";
} else {
    const letters = input.split("");
    const vowels = [];

    for (let i = 0; i < letters.length; i++) {
        const char = letters[i].toLowerCase();
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            vowels.push(letters[i]); // Keep original case
        }
    }

    output.innerHTML = `Given string: ${input}<br><br>`;
    output.innerHTML += `Vowels in the string: ${vowels.join(", ")}<br>`;
    output.innerHTML += `Number of vowels: ${vowels.length}`;
}
