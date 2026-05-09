let number, attempts, max;

const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const bestDisplay = document.getElementById("best");

function startGame() {
    max = +document.getElementById("difficulty").value;
    number = Math.floor(Math.random() * max) + 1;
    attempts = Math.ceil(Math.log2(max)) + 2;
    attemptsDisplay.textContent = attempts;
    message.textContent = "";
}

function checkGuess() {
    const guess = +document.getElementById("guess").value;
    if (!guess) return alert("Enter a number!");

    attempts--;
    attemptsDisplay.textContent = attempts;

    if (guess === number) {
        message.textContent = "🎉 Correct!";
        message.classList.add("win");

        let best = localStorage.getItem("best") || Infinity;
        if (attempts < best) {
        localStorage.setItem("best", attempts);
        }
        loadBest();
    }
    else if (attempts <= 0) {
        message.textContent = "💀 You lost! Number was " + number;
    }
    else {
        let diff = Math.abs(guess - number);
        if (diff <= 3) {
        message.textContent = "🔥 Very close!";
        } else if (guess > number) {
        message.textContent = "📉 Too high!";
        } else {
        message.textContent = "📈 Too low!";
        }
    }
}

function resetGame() {
    startGame();
    document.getElementById("guess").value = "";
}

function loadBest() {
    bestDisplay.textContent = localStorage.getItem("best") || "N/A";
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

document.getElementById("difficulty").addEventListener("change", startGame);

startGame();
loadBest();