// Prompt user for month and year
let monthInput = prompt("Enter the month number (1-12):");
let yearInput = prompt("Enter the year (4 digit number):");


let month = parseInt(monthInput);
let year = parseInt(yearInput);


if (
    isNaN(month) || month < 1 || month > 12 ||
    isNaN(year) || year < 1
) {
    document.write("Please enter valid month (1-12) and year.");
} else {
    let days;

    switch (month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31;
            break;
        case 4: case 6: case 9: case 11:
            days = 30;
            break;
        case 2:
            // Leap year check
            if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
                days = 29;
            } else {
                days = 28;
            }
            break;
    }

    document.write(`Month: ${month}<br>Year: ${year}<br>Number of days: ${days}`);
}
