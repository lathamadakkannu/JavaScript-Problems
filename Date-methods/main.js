// Utility function for logging & displaying
function showResult(label, value) {
  console.log(`${label}:`, value);
  document.getElementById("output").innerHTML += `<strong>${label} :</strong><br>${value}<br><br>`;
}

const date = new Date();

showResult("new Date", date);
showResult("getFullYear", date.getFullYear());
showResult("getMonth", date.getMonth());       // (0 = Jan, 11 = Dec)
showResult("getDate", date.getDate());
showResult("getDay", date.getDay());           // (0 = Sunday, 6 = Saturday)
showResult("getHours", date.getHours());
showResult("getMinutes", date.getMinutes());
showResult("getSeconds", date.getSeconds());
showResult("getMilliseconds", date.getMilliseconds());

// Current timestamp in milliseconds (default behavior)
showResult("getTime (ms since 1970)", date.getTime());

// Human readable full date & time
showResult("toLocaleString", date.toLocaleString());

// Only the time
showResult("toLocaleTimeString", date.toLocaleTimeString());

// Only the date
showResult("toLocaleDateString", date.toLocaleDateString());

