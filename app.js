const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
let snake;
let food;
let direction;
let score;
let highScore = localStorage.getItem("snakeHigh") || 0;
let game;
let running = false;
let speed = 120;
let level = "facile";

document.getElementById("highScore").textContent = highScore;

const eatSound = new Audio("C:\Users\Oracle\Music/AMBONDRONA-Eo foana.mp3");
const gameOverSound = new Audio("C:\Users\Oracle\Music/AMBONDRONA-Eo foana.mp3");

function initGame() {
  snake = [{ x: 100, y: 100 }];
  direction = "RIGHT";
  food = randomFood();
  score = 0;
  document.getElementById("score").textContent = score;
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

document.querySelectorAll("[data-dir]").forEach(btn => {
  btn.onclick = () => {
    const dir = btn.dataset.dir;
    if (dir === "UP" && direction !== "DOWN") direction = "UP";
    if (dir === "DOWN" && direction !== "UP") direction = "DOWN";
    if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
    if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
  };
});

document.getElementById("startBtn").onclick = () => {
  if (!running) {
    running = true;
    initGame();
    setLevel();
    game = setInterval(draw, speed);
  }
};

document.getElementById("pauseBtn").onclick = () => {
  running = false;
  clearInterval(game);
};

document.getElementById("levelSelect").addEventListener("change",() => {
  if (running){
    clearInterval(game);
    setLevel();
    game=setInterval(draw,speed);
  }
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snake.forEach(p => {
    ctx.fillStyle = "#00ff99";
    ctx.fillRect(p.x, p.y, box, box);
  });

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let head = { ...snake[0] };

  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;

  // ✅ COLLISION PARFAITE
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x > canvas.width - box ||
    head.y > canvas.height - box ||
    snake.some(p => p.x === head.x && p.y === head.y)
  ) {
    clearInterval(game);
    gameOverSound.play();
    alert("💀 GAME OVER");
    running = false;
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    eatSound.play();
    score++;
    document.getElementById("score").textContent = score;
    food = randomFood();
  } else {
    snake.pop();
  }
}


function randomFood() {
  const cols = canvas.width / box;
  const rows = canvas.height / box;

  return {
    x: Math.floor(Math.random() * (cols - 2) + 1) * box,
    y: Math.floor(Math.random() * (rows - 2) + 1) * box
  };
}
function setLevel(){
  const select =document.getElementById("levelSelect");
  level=select.value;

  if (level === "facile"){
    speed = 160;
  }else if (level === "moyen"){
    speed = 120;
  }else if(level ==="difficile"){
    speed=80;
  }
}

