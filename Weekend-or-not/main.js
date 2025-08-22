// Get date input from the user in DD/MM/YYYY format
const inputDate = prompt("Enter a date (DD/MM/YYYY):");


const output = document.getElementById('output');

// Validate input
if (!inputDate) {
    output.innerHTML = "Please enter a valid date.";
} else {
    // Split the input into day, month, year
    const parts = inputDate.split("/");
    if (parts.length !== 3) {
        output.innerHTML = "Invalid format. Please use DD/MM/YYYY.";
    } else {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // JS months are 0-based
        const year = parseInt(parts[2], 10);

        const date = new Date(year, month, day);

        if (isNaN(date)) {
            output.innerHTML = "Invalid date. Please enter a correct date.";
        } else {
            const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const dayName = daysOfWeek[date.getDay()];
            const isWeekend = (date.getDay() === 0 || date.getDay() === 6);

            output.innerHTML = `Given date: ${inputDate}<br>`;
            output.innerHTML += `Day of the week: ${dayName}<br>`;
            output.innerHTML += isWeekend ? "It is a weekend." : "It is not a weekend.";
        }
    }
}
