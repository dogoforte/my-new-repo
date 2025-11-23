const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");
const gameOverEl = document.getElementById("game-over");
const finalScoreEl = document.getElementById("final-score");
const restartBtn = document.getElementById("restart");
const statusEl = document.getElementById("status");

const gridSize = 24; // tamanho de cada célula em pixels
const tileCount = canvas.width / gridSize; // quantidade de células por eixo
const speed = 8; // frames por segundo

let snake = [
  { x: 8, y: 10 },
  { x: 7, y: 10 },
  { x: 6, y: 10 },
];
let direction = { x: 1, y: 0 };
let nextDirection = { ...direction };
let food = spawnFood();
let score = 0;
let highScore = Number(localStorage.getItem("snake-high-score")) || 0;
let loopId;
let isPaused = false;

highScoreEl.textContent = highScore;

function spawnFood() {
  let newFood;
  do {
    newFood = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
  } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y));
  return newFood;
}

function setDirection(x, y) {
  // impede reversão direta
  if (x === -direction.x && y === -direction.y) return;
  nextDirection = { x, y };
}

function handleInput(event) {
  const key = event.key.toLowerCase();
  if (key === "arrowup" || key === "w") {
    event.preventDefault();
    setDirection(0, -1);
  }
  if (key === "arrowdown" || key === "s") {
    event.preventDefault();
    setDirection(0, 1);
  }
  if (key === "arrowleft" || key === "a") {
    event.preventDefault();
    setDirection(-1, 0);
  }
  if (key === "arrowright" || key === "d") {
    event.preventDefault();
    setDirection(1, 0);
  }
  if (key === " " || key === "p") {
    event.preventDefault();
    togglePause();
  }
}

document.addEventListener("keydown", handleInput);
restartBtn.addEventListener("click", restartGame);

function update() {
  if (isPaused) return;

  direction = nextDirection;
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  // colisão com borda
  if (head.x < 0 || head.y < 0 || head.x >= tileCount || head.y >= tileCount) {
    return endGame();
  }

  // colisão com o próprio corpo
  if (snake.some((segment) => segment.x === head.x && segment.y === head.y)) {
    return endGame();
  }

  snake.unshift(head);

  // comer comida
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = score;
    food = spawnFood();
  } else {
    snake.pop();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // desenha comida
  ctx.fillStyle = "#f97316";
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

  // desenha cobra
  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? "#16a34a" : "#22c55e";
    ctx.fillRect(
      segment.x * gridSize + 2,
      segment.y * gridSize + 2,
      gridSize - 4,
      gridSize - 4
    );
  });
}

function loop() {
  update();
  draw();
}

function startGame() {
  score = 0;
  scoreEl.textContent = score;
  snake = [
    { x: 8, y: 10 },
    { x: 7, y: 10 },
    { x: 6, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };
  food = spawnFood();
  isPaused = false;
  setStatus("Jogando");
  gameOverEl.classList.add("hidden");
  clearInterval(loopId);
  loopId = setInterval(loop, 1000 / speed);
}

function endGame() {
  clearInterval(loopId);
  finalScoreEl.textContent = `Você fez ${score} ponto(s).`;
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("snake-high-score", String(highScore));
    highScoreEl.textContent = highScore;
  }
  setStatus("Fim de jogo");
  gameOverEl.classList.remove("hidden");
}

function restartGame() {
  startGame();
}

function togglePause() {
  if (!gameOverEl.classList.contains("hidden")) return;
  isPaused = !isPaused;
  setStatus(isPaused ? "Pausado" : "Jogando", isPaused);
}

function setStatus(text, paused = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("paused", paused);
}

// inicia o jogo ao carregar a página
startGame();
