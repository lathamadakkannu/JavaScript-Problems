// Get year input from the user
const year = parseInt(prompt("Enter a year(4 digit number):"));

const output = document.getElementById('output');

// Check if the input is a valid number
if (isNaN(year)) {
    output.innerHTML = "Please enter a valid number.";
} else {
    // Display the given year
    output.innerHTML = "Given year = " + year + "<br><br>";

    // Check for leap year
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        output.innerHTML += year + " is a Leap year";
    } else {
        output.innerHTML += year + " is not a Leap year";
    }
}
