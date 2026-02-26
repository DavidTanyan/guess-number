const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const restartBtn = document.getElementById("restart-btn");
const difficultySelect = document.getElementById("difficulty");

let randomNumber;
let attempts;
let maxAttempts;
let minNumber;
let maxNumber;


function initGame() {
    const difficulty = difficultySelect.value;

    if (difficulty === "easy") {
        minNumber = 1;
        maxNumber = 50;
        maxAttempts = 10;
    } else if (difficulty === "medium") {
        minNumber = 1;
        maxNumber = 100;
        maxAttempts = 10;
    } else if (difficulty === "hard") {
        minNumber = 1;
        maxNumber = 200;
        maxAttempts = 15;
    }

    randomNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
    attempts = 0;

    messageEl.textContent = `Угадайте число от ${minNumber} до ${maxNumber}`;
    attemptsEl.textContent = `Попытки: ${attempts} / ${maxAttempts}`;
    guessInput.disabled = false;
    guessBtn.disabled = false;
    restartBtn.classList.add("hidden");
    guessInput.value = "";
}

function checkGuess() {
    const userGuess = Number(guessInput.value);

    if (!userGuess || userGuess < minNumber || userGuess > maxNumber) {
        messageEl.textContent = `Введите число от ${minNumber} до ${maxNumber}`;
        return;
    }

    attempts++;
    attemptsEl.textContent = `Попытки: ${attempts} / ${maxAttempts}`;

    if (userGuess < randomNumber) {
        messageEl.textContent = "Слишком маленькое!";
    } else if (userGuess > randomNumber) {
        messageEl.textContent = "Слишком большое!";
    } else {
        messageEl.textContent = `Поздравляем! Вы угадали число ${randomNumber} за ${attempts} попыток.`;
        endGame();
        return;
    }

    if (attempts >= maxAttempts) {
        messageEl.textContent = `Вы проиграли! Загаданное число было ${randomNumber}.`;
        endGame();
    }
}


function endGame() {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    restartBtn.classList.remove("hidden");
}

guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", initGame);
difficultySelect.addEventListener("change", initGame);

// Старт игры при загрузке
initGame();