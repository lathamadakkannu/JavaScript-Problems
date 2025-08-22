// Display heading
document.write("Multiplication Table<br><br>");


let tableInput = prompt("Enter the table you want:");
let lastValueInput = prompt("Enter the last value:");


if (isNaN(tableInput) || tableInput.trim() === "" || isNaN(lastValueInput) || lastValueInput.trim() === "") {
    document.write("Please enter valid numbers.");
} else {
    let table = parseInt(tableInput);
    let lastValue = parseInt(lastValueInput);

   
    for (let i = 1; i <= lastValue; i++) {
        let result = i * table;
        document.write(`${i} x ${table} = ${result}<br>`);
    }
}
