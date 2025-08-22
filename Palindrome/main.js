// Prompt the user to enter a number
let number = prompt("Enter a number:");

// Validate input
if (isNaN(number) || number.trim() === "") {
    document.write("Please enter a valid number.");
} else {
    let originalNumber = parseInt(number);
    let reversedNumber = 0;
    let temp = originalNumber;

    // Reverse the number
    while (temp > 0) {
        let digit = temp % 10;
        reversedNumber = reversedNumber * 10 + digit;
        temp = Math.floor(temp / 10);
    }

    // Display the reversed number
    document.write(`Reverse of the number is: ${reversedNumber}<br><br>`);

    // Check if it is a palindrome
    if (reversedNumber === originalNumber) {
        document.write("Palindrome");
    } else {
        document.write("Not a palindrome");
    }
}
