// Prompt the user to enter a number
let input = prompt("Enter a number to find its factorial:");

if (isNaN(input) || input.trim() === "" || parseInt(input) < 0) {
    document.write("Please enter a valid non-negative number.");
} else {
    let n = parseInt(input);
    let factorial = 1;

   
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }

    document.write(`Factorial of ${n} is: ${factorial}`);
}
