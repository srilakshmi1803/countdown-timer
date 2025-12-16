let countdown;
const countdownDisplay = document.getElementById("Countdown");
const timeInput = document.getElementById("timeInput");
const startButton = document.getElementById("startButton");
const resetButton = document.getElementById("resetbutton");

startButton.addEventListener("click", () => {
    let timeLeft = parseInt(timeInput.value);
    
    if (isNaN(timeLeft) || timeLeft <= 0) {
        alert("Please enter a valid time in seconds");
        return;
    }
    clearInterval(countdown);
    updateDisplay(timeLeft);

    countdown = setInterval(() => {
        timeLeft--;
        updateDisplay(timeLeft);
        if (timeLeft <= 0) {
            clearInterval(countdown);
            countdownDisplay.innerText = "Time's Up!";
        }
    }, 1000);
});

resetButton.addEventListener("click", () => {
    clearInterval(countdown);
    countdownDisplay.innerText = "00:00";
    timeInput.value = "";
});

function updateDisplay(seconds) {
    let minutes = Math.floor(seconds / 60);
    seconds = seconds % 60;
    countdownDisplay.innerText = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}