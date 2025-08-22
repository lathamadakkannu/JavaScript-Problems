// Prompt the user for input
let firstInput = prompt("Enter the first value:");
let operator = prompt("Enter the operator (+, -, *, /):");
let secondInput = prompt("Enter the second value:");

// Validate input
if (
    isNaN(firstInput) || firstInput.trim() === "" ||
    isNaN(secondInput) || secondInput.trim() === "" ||
    !["+", "-", "*", "/"].includes(operator)
) {
    document.write("Please enter valid numbers and a valid operator (+, -, *, /).");
} else {
    let a = parseInt(firstInput);
    let b = parseInt(secondInput);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            document.write(`Inputs: ${a} ${operator} ${b}<br>`);
            document.write(`Result: ${result}`);
            break;
        case "-":
            result = a - b;
            document.write(`Inputs: ${a} ${operator} ${b}<br>`);
            document.write(`Result: ${result}`);
            break;
        case "*":
            result = a * b;
            document.write(`Inputs: ${a} ${operator} ${b}<br>`);
            document.write(`Result: ${result}`);
            break;
        case "/":
            if (b === 0) {
                document.write(`Inputs: ${a} ${operator} ${b}<br>`);
                document.write("Division by zero is not allowed.");
            } else {
                result = a / b;
                document.write(`Inputs: ${a} ${operator} ${b}<br>`);
                document.write(`Result: ${result}`);
            }
            break;
    }
}
