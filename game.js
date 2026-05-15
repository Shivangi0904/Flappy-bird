const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const bestScoreEl = document.getElementById("best-score");
const statusTextEl = document.getElementById("status-text");
const startButton = document.getElementById("start-button");

const WORLD = {
  width: canvas.width,
  height: canvas.height,
  gravity: 0.45,
  flapVelocity: -7.6,
  obstacleSpeed: 2.85,
  obstacleWidth: 116,
  gapHeight: 195,
  obstacleSpacing: 235,
  floorHeight: 96,
};

const state = {
  phase: "idle",
  score: 0,
  bestScore: Number(localStorage.getItem("badminton-flaps-best") || 0),
  shuttle: {
    x: 110,
    y: 310,
    radius: 20,
    velocity: 0,
    rotation: -0.1,
  },
  obstacles: [],
  animationFrame: null,
  lastTime: 0,
};

bestScoreEl.textContent = String(state.bestScore);

function resetGame() {
  state.phase = "idle";
  state.score = 0;
  state.shuttle.y = 310;
  state.shuttle.velocity = 0;
  state.shuttle.rotation = -0.1;
  state.obstacles = [];
  state.lastTime = 0;

  for (let i = 0; i < 4; i += 1) {
    spawnObstacle(WORLD.width + 220 + i * WORLD.obstacleSpacing);
  }

  updateScore();
  statusTextEl.textContent = "Tap the canvas, click, or press Space to begin.";
  startButton.textContent = "Start Match";
}

function spawnObstacle(x) {
  const marginTop = 110;
  const marginBottom = WORLD.floorHeight + 120;
  const minGapY = marginTop + WORLD.gapHeight / 2;
  const maxGapY = WORLD.height - marginBottom - WORLD.gapHeight / 2;
  const gapY = minGapY + Math.random() * (maxGapY - minGapY);

  state.obstacles.push({
    x,
    gapY,
    scored: false,
  });
}

function startGame() {
  if (state.phase === "running") {
    return;
  }

  if (state.phase === "crashed" || state.phase === "idle") {
    state.phase = "running";
    state.score = 0;
    state.shuttle.y = 310;
    state.shuttle.velocity = 0;
    state.shuttle.rotation = -0.1;
    state.obstacles = [];
    state.lastTime = 0;

    for (let i = 0; i < 4; i += 1) {
      spawnObstacle(WORLD.width + 220 + i * WORLD.obstacleSpacing);
    }

    updateScore();
    statusTextEl.textContent = "Rally in progress.";
    startButton.textContent = "Restart Match";
    flap();
  }
}

function updateScore() {
  scoreEl.textContent = String(state.score);
  bestScoreEl.textContent = String(state.bestScore);
}

function flap() {
  if (state.phase === "idle") {
    startGame();
    return;
  }

  if (state.phase !== "running") {
    return;
  }

  state.shuttle.velocity = WORLD.flapVelocity;
}

function update(delta) {
  const shuttle = state.shuttle;
  shuttle.velocity += WORLD.gravity * delta;
  shuttle.y += shuttle.velocity * delta * 1.15;
  shuttle.rotation = Math.max(-0.7, Math.min(1.15, shuttle.velocity / 11));

  for (const obstacle of state.obstacles) {
    obstacle.x -= WORLD.obstacleSpeed * delta * 1.15;

    if (!obstacle.scored && obstacle.x + WORLD.obstacleWidth < shuttle.x) {
      obstacle.scored = true;
      state.score += 1;

      if (state.score > state.bestScore) {
        state.bestScore = state.score;
        localStorage.setItem("badminton-flaps-best", String(state.bestScore));
      }

      updateScore();
    }
  }

  const firstObstacle = state.obstacles[0];
  if (firstObstacle && firstObstacle.x + WORLD.obstacleWidth < -40) {
    state.obstacles.shift();
    const lastObstacle = state.obstacles[state.obstacles.length - 1];
    spawnObstacle(lastObstacle.x + WORLD.obstacleSpacing);
  }

  if (shuttle.y + shuttle.radius > WORLD.height - WORLD.floorHeight || shuttle.y - shuttle.radius < 0) {
    crash();
    return;
  }

  for (const obstacle of state.obstacles) {
    const insideX =
      shuttle.x + shuttle.radius > obstacle.x &&
      shuttle.x - shuttle.radius < obstacle.x + WORLD.obstacleWidth;

    if (!insideX) {
      continue;
    }

    const gapTop = obstacle.gapY - WORLD.gapHeight / 2;
    const gapBottom = obstacle.gapY + WORLD.gapHeight / 2;

    if (shuttle.y - shuttle.radius < gapTop || shuttle.y + shuttle.radius > gapBottom) {
      crash();
      return;
    }
  }
}

function crash() {
  state.phase = "crashed";
  statusTextEl.textContent = "Match over. Tap or press Space to restart.";
  startButton.textContent = "Play Again";
}

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, WORLD.height);
  sky.addColorStop(0, "#90ddff");
  sky.addColorStop(0.68, "#e8faff");
  sky.addColorStop(0.681, "#c9b07c");
  sky.addColorStop(1, "#ead5a3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  drawCloud(80, 98, 1);
  drawCloud(280, 150, 0.84);
  drawCloud(340, 82, 0.68);

  ctx.fillStyle = "#8ccf65";
  ctx.fillRect(0, WORLD.height - WORLD.floorHeight, WORLD.width, 16);

  ctx.fillStyle = "#c4a46d";
  ctx.fillRect(0, WORLD.height - WORLD.floorHeight + 16, WORLD.width, WORLD.floorHeight - 16);

  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, WORLD.height - WORLD.floorHeight / 2);
  ctx.lineTo(WORLD.width, WORLD.height - WORLD.floorHeight / 2);
  ctx.stroke();
}

function drawCloud(x, y, scale) {
  ctx.beginPath();
  ctx.arc(x, y, 22 * scale, 0, Math.PI * 2);
  ctx.arc(x + 22 * scale, y - 10 * scale, 18 * scale, 0, Math.PI * 2);
  ctx.arc(x + 48 * scale, y, 26 * scale, 0, Math.PI * 2);
  ctx.arc(x + 22 * scale, y + 8 * scale, 24 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawShuttlecock() {
  const { x, y, rotation } = state.shuttle;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  ctx.fillStyle = "#fefefe";
  ctx.beginPath();
  ctx.moveTo(-10, -26);
  ctx.lineTo(16, -4);
  ctx.lineTo(6, 20);
  ctx.lineTo(-18, -6);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#d5dbe3";
  ctx.lineWidth = 2;
  for (let i = -10; i <= 10; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, -18);
    ctx.lineTo(i + 10, 6);
    ctx.stroke();
  }

  ctx.fillStyle = "#c9782b";
  ctx.beginPath();
  ctx.ellipse(0, 18, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffe8b8";
  ctx.beginPath();
  ctx.ellipse(0, 15, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawRacket(obstacle, isTop) {
  const x = obstacle.x;
  const gapTop = obstacle.gapY - WORLD.gapHeight / 2;
  const gapBottom = obstacle.gapY + WORLD.gapHeight / 2;
  const headHeight = 132;
  const headWidth = 98;
  const handleLength = 108;
  const handleWidth = 18;

  ctx.save();

  if (isTop) {
    ctx.translate(x + WORLD.obstacleWidth / 2, gapTop - 12);
    ctx.rotate(Math.PI);
  } else {
    ctx.translate(x + WORLD.obstacleWidth / 2, gapBottom + 12);
  }

  ctx.fillStyle = "#4e2f1b";
  ctx.fillRect(-handleWidth / 2, 0, handleWidth, handleLength);

  ctx.strokeStyle = "#102542";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.ellipse(0, handleLength + headHeight / 2, headWidth / 2, headHeight / 2, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(16, 37, 66, 0.35)";
  ctx.lineWidth = 2;
  for (let xLine = -32; xLine <= 32; xLine += 16) {
    ctx.beginPath();
    ctx.moveTo(xLine, handleLength + 12);
    ctx.lineTo(xLine, handleLength + headHeight - 12);
    ctx.stroke();
  }

  for (let yLine = handleLength + 20; yLine <= handleLength + headHeight - 20; yLine += 18) {
    ctx.beginPath();
    ctx.moveTo(-36, yLine);
    ctx.lineTo(36, yLine);
    ctx.stroke();
  }

  ctx.fillStyle = "#d7a54a";
  ctx.fillRect(-handleWidth / 2, handleLength - 18, handleWidth, 18);

  ctx.restore();
}

function drawObstacles() {
  for (const obstacle of state.obstacles) {
    drawRacket(obstacle, true);
    drawRacket(obstacle, false);
  }
}

function drawOverlay() {
  if (state.phase === "running") {
    return;
  }

  ctx.fillStyle = "rgba(16, 37, 66, 0.14)";
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  roundRect(42, 220, WORLD.width - 84, 180, 26);
  ctx.fill();

  ctx.fillStyle = "#14324a";
  ctx.textAlign = "center";
  ctx.font = "bold 30px Trebuchet MS";
  ctx.fillText(state.phase === "crashed" ? "Match Over" : "Badminton Flaps", WORLD.width / 2, 285);

  ctx.font = "18px Trebuchet MS";
  ctx.fillStyle = "#567186";
  ctx.fillText(
    state.phase === "crashed" ? "Tap to restart the rally." : "Tap, click, or press Space to flap.",
    WORLD.width / 2,
    325
  );

  ctx.font = "bold 22px Trebuchet MS";
  ctx.fillStyle = "#ef4e1a";
  ctx.fillText(`Best Score: ${state.bestScore}`, WORLD.width / 2, 365);
}

function roundRect(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function render() {
  drawBackground();
  drawObstacles();
  drawShuttlecock();
  drawOverlay();
}

function loop(timestamp) {
  if (!state.lastTime) {
    state.lastTime = timestamp;
  }

  const delta = Math.min((timestamp - state.lastTime) / 16.6667, 1.8);
  state.lastTime = timestamp;

  if (state.phase === "running") {
    update(delta);
  }

  render();
  state.animationFrame = window.requestAnimationFrame(loop);
}

function handlePrimaryInput(event) {
  if (event) {
    event.preventDefault();
  }

  if (state.phase === "crashed") {
    startGame();
    return;
  }

  flap();
}

startButton.addEventListener("click", startGame);
canvas.addEventListener("pointerdown", handlePrimaryInput);
window.addEventListener("keydown", (event) => {
  if (event.code !== "Space") {
    return;
  }

  event.preventDefault();
  handlePrimaryInput(event);
});

resetGame();
render();
state.animationFrame = window.requestAnimationFrame(loop);
