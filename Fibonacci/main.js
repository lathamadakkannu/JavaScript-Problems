
let n = parseInt(prompt("Enter the Fibonacci term (n):"));


if (n <= 0) {
    document.write("Please enter a positive integer.");
} else {
    let a = 1, b = 1, c;

    if (n === 1 || n === 2) {
        c = 1;
    } else {
        for (let i = 3; i <= n; i++) {
            c = a + b;
            a = b;
            b = c;
        }
    }

    document.write("The " + n + "th Fibonacci number is: " + c);
}
