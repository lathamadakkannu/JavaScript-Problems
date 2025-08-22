// Prompt the user to enter a number
let input = prompt("Enter a number:");

if (isNaN(input) || input.trim() === "") {
    document.write("Please enter a valid number.");
} else {
    let number = parseInt(input);
    let reversed = 0;
    let temp = number;

    // Reverse the number
    while (temp > 0) {
        let digit = temp % 10;
        reversed = reversed * 10 + digit;
        temp = Math.floor(temp / 10);
    }


    document.write(`Original number: ${number}<br>`);
    document.write(`Reverse of the number: ${reversed}`);
}
