const dice = document.getElementById("dice");
const rollBtn = document.getElementById("rollBtn");
const diceNumber = document.getElementById("diceNumber");
const timerDisplay = document.getElementById("timerDisplay");
const motivationText = document.getElementById("motivationText");
const challengeBtn = document.getElementById("challengeBtn");
const challengeStatus = document.getElementById("challengeStatus");

let timerInterval;
let remainingTime = 0;

// 🎲 Roll Dice Function with Animation
rollBtn.addEventListener("click", () => {
  dice.classList.add("rolling");
  diceNumber.textContent = "Rolling... 🎲";

  setTimeout(() => {
    const num = Math.floor(Math.random() * 6) + 1;
    dice.classList.remove("rolling");
    dice.textContent = getDiceEmoji(num);
    diceNumber.textContent = `You rolled: ${num} hour${num > 1 ? 's' : ''} study session!`;

    clearInterval(timerInterval);
    startTimer(num * 60 * 60);
    updateMotivation(num);
  }, 1200);
});

// 🎲 Emoji Representation for Dice Faces
function getDiceEmoji(num) {
  const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  return faces[num - 1];
}

// ⏱ Timer Function
function startTimer(seconds) {
  remainingTime = seconds;
  updateDisplay();
  timerInterval = setInterval(() => {
    remainingTime--;
    updateDisplay();

    if (remainingTime <= 0) {
      clearInterval(timerInterval);
      motivationText.textContent = "⏰ Time's up! Take a break and roll again!";
    }
  }, 1000);
}

function updateDisplay() {
  const h = String(Math.floor(remainingTime / 3600)).padStart(2, "0");
  const m = String(Math.floor((remainingTime % 3600) / 60)).padStart(2, "0");
  const s = String(remainingTime % 60).padStart(2, "0");
  timerDisplay.textContent = `${h}:${m}:${s}`;
}

// ☕ Break Buttons
document.getElementById("break5").addEventListener("click", () => startTimer(5 * 60));
document.getElementById("break10").addEventListener("click", () => startTimer(10 * 60));

// 💡 Motivation Function
function updateMotivation(num) {
  const messages = [
    "Keep pushing forward! 💪",
    "Focus mode: ON 🔥",
    "You’re doing amazing! 🚀",
    "Success = Study + Consistency 📘",
    "Stay sharp and keep learning! 🧠",
    "Make today count! 🌟"
  ];
  motivationText.textContent = messages[num - 1];
}

// ⚔️ Challenge Section (Simulated)
challengeBtn.addEventListener("click", () => {
  challengeStatus.textContent = "🔍 Searching for an opponent...";
  setTimeout(() => {
    challengeStatus.textContent = "🎉 Opponent found! Study together with same timer!";
  }, 2000);
});
