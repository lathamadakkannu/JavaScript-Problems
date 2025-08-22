// Prompt the user to enter a number
let input = prompt("Enter a number to display factorials up to:");


if (isNaN(input) || input.trim() === "" || parseInt(input) < 0) {
    document.write("Please enter a valid non-negative number.");
} else {
    let n = parseInt(input);
    let factorial = 1;

    document.write(`Factorials up to ${n}:<br><br>`);

    // Calculate and display factorials from 1 to n
    for (let i = 1; i <= n; i++) {
        factorial *= i;
        document.write(`${i}! = ${factorial}<br>`);
    }
}
