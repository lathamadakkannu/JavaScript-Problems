function tossCoin() {
  const userChoice = prompt("Enter 'head' or 'tail':");
  const resultDiv = document.getElementById("result");

  if (!userChoice) {
    resultDiv.textContent = "❌ You canceled the prompt.";
    return;
  }

  const choice = userChoice.trim().toLowerCase();
  if (choice !== "head" && choice !== "tail") {
    resultDiv.textContent = "⚠️ Please enter a valid word: 'head' or 'tail'";
    return;
  }

  // Computer randomly chooses Head or Tail
  const tossResult = Math.random() < 0.5 ? "head" : "tail";

  // Show result
  if (choice === tossResult) {
    resultDiv.innerHTML = `<strong>🎉 You Win!</strong><br>
      Your Choice: ${choice.toUpperCase()}<br>
      Toss Result: ${tossResult.toUpperCase()}`;
  } else {
    resultDiv.innerHTML = `<strong>😢 You Lose!</strong><br>
      Your Choice: ${choice.toUpperCase()}<br>
      Toss Result: ${tossResult.toUpperCase()}`;
  }
}
