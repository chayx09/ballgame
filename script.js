const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start-btn");

let score = 0;
let timeLeft = 10;
let spawnInterval;
let timerInterval;

const breads = [
  { emoji: "🥐", points: 1 },
  { emoji: "🧁", points: 1 },
  { emoji: "🍞", points: 10 }
];

function createTarget() {
  const bread = breads[Math.floor(Math.random() * breads.length)];

  const target = document.createElement("div");
  target.className = "target";
  target.textContent = bread.emoji;
  target.dataset.points = bread.points;

  const maxX = gameArea.clientWidth - 70;
  const maxY = gameArea.clientHeight - 70;

  target.style.left = Math.random() * maxX + "px";
  target.style.top = Math.random() * maxY + "px";

  target.addEventListener("click", () => {
    score += Number(target.dataset.points);
    scoreDisplay.textContent = score;
    target.remove();
  });

  gameArea.appendChild(target);

  setTimeout(() => {
    if (target.parentNode) {
      target.remove();
    }
  }, 500);
}

function startGame() {
  clearInterval(spawnInterval);
  clearInterval(timerInterval);

  score = 0;
  timeLeft = 10;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameArea.innerHTML = "";

  startBtn.disabled = true;

  spawnInterval = setInterval(createTarget, 300);

  timerInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(spawnInterval);
      clearInterval(timerInterval);

      gameArea.innerHTML = `
        <div style="
          position:absolute;
          top:50%;
          left:50%;
          transform:translate(-50%, -50%);
          font-size:32px;
          color:#8b4513;
          text-align:center;
        ">
          게임 종료!<br>
          최종 점수: ${score}
        </div>
      `;

      startBtn.disabled = false;
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);