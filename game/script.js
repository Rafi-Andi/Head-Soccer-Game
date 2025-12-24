const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const player1 = {
  fallingDown: {},
  idle: {},
  jump: {},
  kick: {},
  backward: {},
  forward: {},
  position: {
    x: 200,
    y: canvas.height - 280,
    vy: 0,
  },
  isIdle: true,
  isBackward: false,
  isForward: false,
  isJump: false,
  isKick: false,
  isFallingDown: false,
  isGrounded: true,
};
const player2 = {
  fallingDown: {},
  idle: {},
  jump: {},
  kick: {},
  backward: {},
  forward: {},
  position: {
    x: 600,
    y: canvas.height - 280,
    vy: 0,
  },
  isIdle: true,
  isBackward: false,
  isForward: false,
  isJump: false,
  isKick: false,
  isFallingDown: false,
};

const goalSide = {
  player1: {
    x: 40,
    y: canvas.height - 390,
  },
  player2: {
    x: 850,
    y: canvas.height - 390,
  },
  width: 100,
  height: 300,
};

let isPaused = false;
let isGameOver = false;
let countdownBeforeStart = 0;
let items = [];
const gravity = 0.1;
let timerInSecond = 2;
let lastMoveFrame = Date.now();
let characterPlayer1 = `Character 04 - Japan`;
let characterPlayer2 = `Character 01 - Brazil`;
let flagPlayer1 = `Japan`;
let flagPlayer2 = `Brazil`;

const flagPlayer1Image = new Image();
const flagPlayer2Image = new Image();

let background = 2;
let ball = 2;
let ballImage = new Image();
let score = {
  player1: 0,
  player2: 0,
};

let nextTimeUpdateTimer = 0;

const updateTimer = (deltaTime) => {
  if (isPaused || isGameOver || countdownBeforeStart > 0) return;

  nextTimeUpdateTimer += deltaTime;
  if (nextTimeUpdateTimer >= 1000) {
    timerInSecond--;
    nextTimeUpdateTimer -= 1000;
  }

  if (timerInSecond <= 0) {
    timerInSecond = 0;
    if (score.player1 === score.player2) {
    } else {
      endGame();
    }
  }
};
const endGame = () => {
  isGameOver = true;
  finalScoreText.textContent = `${flagPlayer1} ${score.player1} - ${score.player2} ${flagPlayer2}`;
  gameOverMenu.style.display = "block";
};

const restartGame = () => {
  score.player1 = 0;
  score.player2 = 0;
  const selectedLevelTime = parseInt(
    document.getElementById("level-select").value
  );
  timerInSecond = selectedLevelTime;
  isGameOver = false;
  isPaused = true;
  items = [];

  player1.position.x = 200;
  player2.position.x = 600;
  resetBall();

  if (gameOverMenu) gameOverMenu.style.display = "none";

  resumeGame();
};
const saveScore = () => {
  const matchData = {
    player1: flagPlayer1,
    player2: flagPlayer2,
    score1: score.player1,
    score2: score.player2,
  };

  let history = JSON.parse(localStorage.getItem("match_history")) || [];
  history.push(matchData);
  localStorage.setItem("match_history", JSON.stringify(history));
  alert("Score successfully saved! ");
};
const drawGameOverPopup = () => {
  ctx.fillStyle = "rgba(0, 0, 0, 0.9)";
  ctx.fillRect(100, 50, 800, 500);

  ctx.fillStyle = "white";
  ctx.font = "Bold 40px Arial";
  ctx.textAlign = "center";
  ctx.fillText("MATCH FINISHED", canvas.width / 2, 120);

  ctx.font = "25px Arial";
  ctx.fillText(
    `${flagPlayer1} ${score.player1} - ${score.player2} ${flagPlayer2}`,
    canvas.width / 2,
    200
  );

  ctx.fillStyle = "#2980b9";
  ctx.fillRect(canvas.width / 2 - 120, 300, 240, 50);
  ctx.fillStyle = "white";
  ctx.fillText("SAVE SCORE", canvas.width / 2, 332);

  ctx.fillStyle = "#e67e22";
  ctx.fillRect(canvas.width / 2 - 120, 380, 240, 50);
  ctx.fillStyle = "white";
  ctx.fillText("RESTART", canvas.width / 2, 412);
};

const drawTimer = () => {
  ctx.fillStyle = "red";
  ctx.font = "Bold 50px Arial";
  ctx.textAlign = "center";
  ctx.fillText(
    timerInSecond.toString().padStart(2, "0"),
    canvas.width / 2,
    150
  );
  ctx.fillStyle = "blue";
  ctx.font = "20px Arial";
  ctx.textAlign = "center";
  ctx.fillText("TIMER", canvas.width / 2, 115);
};
const inisialisasiImage = () => {
  ballImage.src = `../Sprites/Ball 0${ball}.png`;
  flagPlayer1Image.src = `../Sprites/Flag/${flagPlayer1}.png`;
  flagPlayer2Image.src = `../Sprites/Flag/${flagPlayer2}.png`;
  for (let i = 0; i < 5; i++) {
    player1.fallingDown[`frame${i}`] = new Image();
    player1.fallingDown[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Falling Down/Falling Down_00${i}.png`;
    player2.fallingDown[`frame${i}`] = new Image();
    player2.fallingDown[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Falling Down/Falling Down_00${i}.png`;
  }

  for (let i = 0; i < 18; i++) {
    player1.idle[`frame${i}`] = new Image();
    player1.idle[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Idle/Idle_0${i
      .toString()
      .padStart(2, "0")}.png`;
    player2.idle[`frame${i}`] = new Image();
    player2.idle[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Idle/Idle_0${i
      .toString()
      .padStart(2, "0")}.png`;
  }

  for (let i = 0; i < 5; i++) {
    player1.jump[`frame${i}`] = new Image();
    player1.jump[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Jump/Jump_00${i}.png`;
    player2.jump[`frame${i}`] = new Image();
    player2.jump[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Jump/Jump_00${i}.png`;
  }

  for (let i = 0; i < 9; i++) {
    player1.kick[`frame${i}`] = new Image();
    player1.kick[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Kick/Kick_00${i}.png`;
    player2.kick[`frame${i}`] = new Image();
    player2.kick[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Kick/Kick_00${i}.png`;
  }
  for (let i = 0; i < 10; i++) {
    player1.backward[`frame${i}`] = new Image();
    player1.backward[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Move Backward/Move Backward_00${i}.png`;
    player2.backward[`frame${i}`] = new Image();
    player2.backward[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Move Backward/Move Backward_00${i}.png`;
  }
  for (let i = 0; i < 10; i++) {
    player1.forward[`frame${i}`] = new Image();
    player1.forward[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer1}/Move Forward/Move Forward_00${i}.png`;
    player2.forward[`frame${i}`] = new Image();
    player2.forward[
      `frame${i}`
    ].src = `../Sprites/Characters/${characterPlayer2}/Move Forward/Move Forward_00${i}.png`;
  }
};

let loopFallingDown = 0;
let nextTimeUpdateFallingDown = 0;

const drawFallingDown = (deltaTime) => {
  nextTimeUpdateFallingDown += deltaTime;
  if (nextTimeUpdateFallingDown >= 100) {
    loopFallingDown++;
    nextTimeUpdateFallingDown -= 100;

    if (loopFallingDown > 4) {
      loopFallingDown = 0;
    }
  }
  ctx.drawImage(
    player1.fallingDown[`frame${loopFallingDown}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopFallingDownPlayer2 = 0;
let nextTimeUpdateFallingDownPlayer2 = 0;

const drawFallingDownPlayer2 = (deltaTime) => {
  nextTimeUpdateFallingDownPlayer2 += deltaTime;
  if (nextTimeUpdateFallingDownPlayer2 >= 100) {
    loopFallingDownPlayer2++;
    nextTimeUpdateFallingDownPlayer2 -= 100;

    if (loopFallingDownPlayer2 > 4) {
      loopFallingDownPlayer2 = 0;
    }
  }
  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(
    player2.fallingDown[`frame${loopFallingDownPlayer2}`],
    0,
    0,
    200,
    200
  );
  ctx.restore();
};

let loopIdle = 0;
let nextTimeUpdateIdle = 0;

const drawIdle = (deltaTime) => {
  nextTimeUpdateIdle += deltaTime;
  if (nextTimeUpdateIdle >= 40) {
    loopIdle++;
    nextTimeUpdateIdle -= 40;

    if (loopIdle > 17) {
      loopIdle = 0;
    }
  }

  ctx.drawImage(
    player1.idle[`frame${loopIdle}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopIdlePlayer2 = 0;
let nextTimeUpdateIdlePlayer2 = 0;

const drawIdlePlayer2 = (deltaTime) => {
  nextTimeUpdateIdlePlayer2 += deltaTime;
  if (nextTimeUpdateIdlePlayer2 >= 40) {
    loopIdlePlayer2++;
    nextTimeUpdateIdlePlayer2 -= 40;

    if (loopIdlePlayer2 > 17) {
      loopIdlePlayer2 = 0;
    }
  }

  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(player2.idle[`frame${loopIdlePlayer2}`], 0, 0, 200, 200);
  ctx.restore();
};
let loopJump = 0;
let nextTimeUpdateJump = 0;

const drawJump = (deltaTime) => {
  nextTimeUpdateJump += deltaTime;
  if (nextTimeUpdateJump >= 100) {
    loopJump++;
    nextTimeUpdateJump -= 100;

    if (loopJump > 4) {
      loopJump = 0;
    }
  }
  ctx.drawImage(
    player1.jump[`frame${loopJump}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopJumpPlayer2 = 0;
let nextTimeUpdateJumpPlayer2 = 0;

const drawJumpPlayer2 = (deltaTime) => {
  nextTimeUpdateJumpPlayer2 += deltaTime;
  if (nextTimeUpdateJumpPlayer2 >= 100) {
    loopJumpPlayer2++;
    nextTimeUpdateJumpPlayer2 -= 100;

    if (loopJumpPlayer2 > 4) {
      loopJumpPlayer2 = 0;
    }
  }
  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(player2.jump[`frame${loopJumpPlayer2}`], 0, 0, 200, 200);
  ctx.restore();
};

let loopKick = 0;
let nextTimeUpdateKick = 0;

const drawKick = (deltaTime) => {
  nextTimeUpdateKick += deltaTime;
  if (nextTimeUpdateKick >= 50) {
    loopKick++;
    nextTimeUpdateKick -= 50;

    if (loopKick > 8) {
      loopKick = 0;
      player1.isKick = false;
      player1.isIdle = true;
    }
  }
  ctx.drawImage(
    player1.kick[`frame${loopKick}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopKickPlayer2 = 0;
let nextTimeUpdateKickPlayer2 = 0;

const drawKickPlayer2 = (deltaTime) => {
  nextTimeUpdateKickPlayer2 += deltaTime;
  if (nextTimeUpdateKickPlayer2 >= 50) {
    loopKickPlayer2++;
    nextTimeUpdateKickPlayer2 -= 50;

    if (loopKickPlayer2 > 8) {
      loopKickPlayer2 = 0;
      player2.isKick = false;
      player2.isIdle = true;
    }
  }
  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(player2.kick[`frame${loopKickPlayer2}`], 0, 0, 200, 200);
  ctx.restore();
};

let loopMoveBackward = 0;
let nextTimeUpdateBackward = 0;

const drawMoveBackward = (deltaTime) => {
  nextTimeUpdateBackward += deltaTime;
  if (nextTimeUpdateBackward >= 100) {
    loopMoveBackward++;
    nextTimeUpdateBackward -= 100;

    if (loopMoveBackward > 8) {
      loopMoveBackward = 0;
    }
  }
  ctx.drawImage(
    player1.backward[`frame${loopMoveBackward}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopMoveBackwardPlayer2 = 0;
let nextTimeUpdateBackwardPlayer2 = 0;

const drawMoveBackwardPlayer2 = (deltaTime) => {
  nextTimeUpdateBackwardPlayer2 += deltaTime;
  if (nextTimeUpdateBackwardPlayer2 >= 100) {
    loopMoveBackwardPlayer2++;
    nextTimeUpdateBackwardPlayer2 -= 100;

    if (loopMoveBackwardPlayer2 > 8) {
      loopMoveBackwardPlayer2 = 0;
    }
  }
  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(
    player2.backward[`frame${loopMoveBackwardPlayer2}`],
    0,
    0,
    200,
    200
  );
  ctx.restore();
};
let loopMoveForward = 0;
let nextTimeUpdateForward = 0;

const drawMoveForward = (deltaTime) => {
  nextTimeUpdateForward += deltaTime;
  if (nextTimeUpdateForward >= 100) {
    loopMoveForward++;
    nextTimeUpdateForward -= 100;

    if (loopMoveForward > 8) {
      loopMoveForward = 0;
    }
  }

  ctx.drawImage(
    player1.forward[`frame${loopMoveForward}`],
    player1.position.x,
    player1.position.y,
    200,
    200
  );
};
let loopMoveForwardPlayer2 = 0;
let nextTimeUpdateForwardPlayer2 = 0;

const drawMoveForwardPlayer2 = (deltaTime) => {
  nextTimeUpdateForwardPlayer2 += deltaTime;
  if (nextTimeUpdateForwardPlayer2 >= 100) {
    loopMoveForwardPlayer2++;
    nextTimeUpdateForwardPlayer2 -= 100;

    if (loopMoveForwardPlayer2 > 8) {
      loopMoveForwardPlayer2 = 0;
    }
  }

  ctx.save();
  ctx.translate(player2.position.x + 200, player2.position.y);
  ctx.scale(-1, 1);
  ctx.drawImage(
    player2.forward[`frame${loopMoveForwardPlayer2}`],
    0,
    0,
    200,
    200
  );
  ctx.restore();
};

const resetStatePlayer = () => {
  player1.isBackward = false;
  player1.isFallingDown = false;
  player1.isForward = false;
  player1.isIdle = false;
  player1.isJump = false;
  player1.isKick = false;
};
const resetStatePlayer2 = () => {
  player2.isBackward = false;
  player2.isFallingDown = false;
  player2.isForward = false;
  player2.isIdle = false;
  player2.isJump = false;
  player2.isKick = false;
};

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !isGameOver) {
    if (!isPaused) {
      isPaused = true;
      if (pauseMenu) pauseMenu.style.display = "block";
    } else {
      resumeGame();
    }
  }

  keys[e.key] = true;
});
window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
  if (["w", "a", "d", " "].includes(e.key)) {
    if (player1.isGrounded && !player1.isKick) {
      resetStatePlayer();
      player1.isIdle = true;
    }
  }
  if (["ArrowUp", "ArrowLeft", "ArrowRight", "Enter"].includes(e.key)) {
    if (player2.isGrounded && !player2.isKick) {
      resetStatePlayer2();
      player2.isIdle = true;
    }
  }
});
const resumeGame = () => {
  if (pauseMenu) pauseMenu.style.display = "none";

  countdownBeforeStart = 3;

  let countdownInterval = setInterval(() => {
    countdownBeforeStart--;

    if (countdownBeforeStart <= 0) {
      clearInterval(countdownInterval);
      countdownBeforeStart = 0;
      isPaused = false;
    }
  }, 1000);
};
const keys = {};

const handleInput = () => {
  if (keys["a"]) {
    player1.position.x -= 5;
    if (!player1.isJump && !player1.isKick) {
      resetStatePlayer();
      player1.isBackward = true;
    }
  } else if (keys["d"]) {
    player1.position.x += 5;
    if (!player1.isJump && !player1.isKick) {
      resetStatePlayer();
      player1.isForward = true;
    }
  }

  if (keys["w"] && player1.isGrounded) {
    player1.isGrounded = false;
    player1.position.vy = -5;
    resetStatePlayer();
    player1.isJump = true;
  }

  if (keys[" "]) {
    resetStatePlayer();
    player1.isKick = true;
  }

  if (keys["ArrowLeft"]) {
    player2.position.x -= 5;
    if (!player2.isJump && !player2.isKick) {
      resetStatePlayer2();
      player2.isForward = true;
    }
  } else if (keys["ArrowRight"]) {
    player2.position.x += 5;
    if (!player2.isJump && !player2.isKick) {
      resetStatePlayer2();
      player2.isBackward = true;
    }
  }

  if (keys["ArrowUp"] && player2.isGrounded) {
    player2.isGrounded = false;
    player2.position.vy = -5;
    resetStatePlayer2();
    player2.isJump = true;
  }

  if (keys["Enter"]) {
    resetStatePlayer2();
    player2.isKick = true;
  }
};

const bgImage = new Image();
const goalSideImage = new Image();
goalSideImage.src = "../Sprites/Goal - Side.png";

const drawBg = () => {
  bgImage.src = `../Sprites/background${background}.jpg`;
  ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 14; i++) {
    if (i % 2 === 0) {
      ctx.drawImage(flagPlayer1Image, i * 100, canvas.height / 2 + 80, 100, 60);
    } else {
      ctx.drawImage(flagPlayer2Image, i * 100, canvas.height / 2 + 80, 100, 60);
    }
  }

  ctx.fillStyle = "darkblue";
  ctx.fillRect(canvas.width / 2 - 50, 40, 100, 60);

  ctx.fillStyle = "black";
  ctx.font = "Semibold 20px Arial";
  ctx.drawImage(flagPlayer1Image, canvas.width / 2 - 170, 40, 100, 60);
  ctx.drawImage(flagPlayer2Image, canvas.width / 2 + 70, 40, 100, 60);

  ctx.font = "20px Arial";
  ctx.fillText(flagPlayer1, canvas.width / 2 - 120, 120, 100, 60);
  ctx.fillText(flagPlayer2, canvas.width / 2 + 120, 120, 100, 60);

  ctx.font = "Bold 50px Arial";
  ctx.fillStyle = "White";
  ctx.textAlign = "center";
  ctx.backgroundColor = "blue";
  ctx.fillText(`${score.player1}:${score.player2}`, canvas.width / 2, 75);
};

const drawGoalSide = () => {
  ctx.drawImage(
    goalSideImage,
    goalSide.player1.x,
    goalSide.player1.y,
    goalSide.width,
    goalSide.height
  );

  ctx.save();
  ctx.translate(goalSide.player2.x + 100, goalSide.player2.y);
  ctx.scale(-1, 1);
  ctx.drawImage(goalSideImage, 0, 0, goalSide.width, goalSide.height);
  ctx.restore();
};

const update = () => {
  player1.position.vy += gravity;
  player1.position.y += player1.position.vy;
  if (player1.position.x + 200 >= canvas.width) {
    player1.position.x = canvas.width - 200;
  }

  if (player1.position.x < 0) {
    player1.position.x = 0;
  }

  if (
    player1.position.y < canvas.height - 345 &&
    !player1.isKick &&
    !player1.isJump
  ) {
    player1.isFallingDown = true;
  }
  if (player1.position.y > canvas.height - 280 && player1.isFallingDown) {
    player1.isIdle = true;
    player1.position.vy = 0;
  }
  if (player1.position.y < 0) {
    player1.position.y = 0;
    player1.vy = 0;
  }

  if (player1.position.y >= canvas.height - 280) {
    player1.position.y = canvas.height - 280;
    player1.position.vy = 0;

    if (!player1.isGrounded) {
      player1.isGrounded = true;
      player1.isJump = false;
      player1.isFallingDown = false;
      player1.isIdle = true;
    }
  }
  player2.position.vy += gravity;
  player2.position.y += player2.position.vy;

  if (player2.position.x + 200 >= canvas.width) {
    player2.position.x = canvas.width - 200;
  }

  if (player2.position.x < 0) {
    player2.position.x = 0;
  }
  if (
    player2.position.y < canvas.height - 345 &&
    !player2.isKick &&
    !player2.isJump
  ) {
    player2.isFallingDown = true;
  }
  if (player2.position.y > canvas.height - 280 && player2.isFallingDown) {
    player2.isIdle = true;
    player2.position.vy = 0;
  }
  if (player2.position.y < 0) {
    player2.position.y = 0;
    player2.vy = 0;
  }

  if (player2.position.y >= canvas.height - 280) {
    player2.position.y = canvas.height - 280;
    player2.position.vy = 0;

    if (!player2.isGrounded) {
      player2.isGrounded = true;
      player2.isJump = false;
      player2.isFallingDown = false;
      player2.isIdle = true;
    }
  }
};

const itemTypes = ["increase", "decrease", "freeze"];
const itemImages = {
  increase: new Image(),
  decrease: new Image(),
  freeze: new Image(),
};

itemImages.increase.src = "../Sprites/Increase Ball.png";
itemImages.decrease.src = "../Sprites/Decrease Ball.png";
itemImages.freeze.src = "../Sprites/Diamond Ice.png";

let itemSpawnTimer = 0;
let freezeTimer = 0;

const spawnItem = () => {
  const type = itemTypes[Math.floor(Math.random() * itemTypes.length)];
  items.push({
    x: Math.random() * (canvas.width - 50),
    y: -50,
    size: 40,
    type: type,
    vy: 2,
  });
};

const updateItems = (deltaTime) => {
  itemSpawnTimer += deltaTime;
  if (itemSpawnTimer >= 5000) {
    spawnItem();
    itemSpawnTimer = 0;
  }

  items.forEach((item, index) => {
    item.y += item.vy;

    if (
      ballAttr.x < item.x + item.size &&
      ballAttr.x + ballAttr.size > item.x &&
      ballAttr.y < item.y + item.size &&
      ballAttr.y + ballAttr.size > item.y
    ) {
      if (item.type === "increase") {
        ballAttr.size = 80;
      } else if (item.type === "decrease") {
        ballAttr.size = 30;
      } else if (item.type === "freeze") {
        freezeTimer = 3000;
      }

      items.splice(index, 1);
    }

    if (item.y > canvas.height) items.splice(index, 1);
  });

  if (freezeTimer > 0) {
    freezeTimer -= deltaTime;
  }
};

const drawItems = () => {
  items.forEach((item) => {
    ctx.drawImage(itemImages[item.type], item.x, item.y, item.size, item.size);
  });
};
const ballAttr = { x: canvas.width / 2 - 50, y: 0, size: 50, vy: 0, vx: 0 };

const drawBall = () => {
  ctx.save();
  if (freezeTimer > 0) {
    ctx.shadowBlur = 20;
    ctx.shadowColor = "cyan";
    ctx.globalAlpha = 0.8;
  }
  ctx.drawImage(
    ballImage,
    ballAttr.x,
    ballAttr.y,
    ballAttr.size,
    ballAttr.size
  );
  ctx.restore();
};

const resetBall = () => {
  ballAttr.x = canvas.width / 2 - ballAttr.size / 2;
  ballAttr.y = 0;
  ballAttr.vx = 0;
  ballAttr.vy = 0;
};

const updateBall = () => {
  if (isPaused || isGameOver || countdownBeforeStart > 0) return;
  if (freezeTimer > 0) return;
  ballAttr.vy += gravity;
  ballAttr.y += ballAttr.vy;
  ballAttr.x += ballAttr.vx;

  if (ballAttr.y + ballAttr.size > canvas.height - 100) {
    ballAttr.y = canvas.height - 100 - ballAttr.size;
    ballAttr.vy *= -0.3;
  }

  if (checkCollision(ballAttr, player1)) {
    ballAttr.vy = -4;
    ballAttr.vx = 4;

    if (player1.isKick) {
      ballAttr.vx = 12;
      ballAttr.vy = -2;
    }
  }

  if (checkCollision(ballAttr, player2)) {
    ballAttr.vy = -4;
    ballAttr.vx = -4;

    if (player2.isKick) {
      ballAttr.vx = -12;
      ballAttr.vy = -2;
    }
  }

  if (ballAttr.x < 0) {
    ballAttr.x = 0;
    ballAttr.vx *= -0.5;
  }
  if (ballAttr.x + ballAttr.size > canvas.width) {
    ballAttr.x = canvas.width - ballAttr.size;
    ballAttr.vx *= -0.5;
  }

  if (
    ballAttr.x + ballAttr.size < goalSide.player1.x + goalSide.width &&
    ballAttr.y > goalSide.player1.y
  ) {
    score.player2 += 1;
    if (timerInSecond <= 0) {
      endGame();
    } else {
      ballAttr.x = canvas.width / 2 - 50;
      ballAttr.y = 0;
      ballAttr.vx = 0;
      ballAttr.vy = 0;
    }
  }
  if (ballAttr.x > goalSide.player2.x && ballAttr.y > goalSide.player2.y) {
    score.player1 += 1;
    if (timerInSecond <= 0) {
      endGame();
    } else {
      ballAttr.x = canvas.width / 2 - 50;
      ballAttr.y = 0;
      ballAttr.vx = 0;
      ballAttr.vy = 0;
    }
  }
};

const checkCollision = (ball, p) => {
  return (
    ball.x < p.position.x + 150 &&
    ball.x + ball.size > p.position.x + 50 &&
    ball.y < p.position.y + 200 &&
    ball.y + ball.size > p.position.y + 30
  );
};

const gameLoop = () => {
  const now = Date.now();
  const deltaTime = now - lastMoveFrame;
  lastMoveFrame = now;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBg();
  if (!isPaused && !isGameOver && countdownBeforeStart <= 0) {
    updateTimer(deltaTime);
    handleInput();
    update();
    updateBall();
    updateItems(deltaTime);
  }
  if (countdownBeforeStart > 0) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "yellow";
    ctx.font = "Bold 150px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(countdownBeforeStart, canvas.width / 2, canvas.height / 2);
  }

  drawTimer();
  if (player1.isIdle) {
    drawIdle(deltaTime);
  } else if (player1.isBackward) {
    drawMoveBackward(deltaTime);
  } else if (player1.isForward) {
    drawMoveForward(deltaTime);
  } else if (player1.isKick) {
    drawKick(deltaTime);
  } else if (player1.isJump) {
    drawJump(deltaTime);
  } else if (player1.isFallingDown) {
    drawFallingDown(deltaTime);
  }

  if (player2.isIdle) {
    drawIdlePlayer2(deltaTime);
  } else if (player2.isBackward) {
    drawMoveBackwardPlayer2(deltaTime);
  } else if (player2.isForward) {
    drawMoveForwardPlayer2(deltaTime);
  } else if (player2.isKick) {
    drawKickPlayer2(deltaTime);
  } else if (player2.isJump) {
    drawJumpPlayer2(deltaTime);
  } else if (player2.isFallingDown) {
    drawFallingDownPlayer2(deltaTime);
  }
  drawBall();
  drawItems();
  drawGoalSide();
  requestAnimationFrame(gameLoop);
};

const gameStart = () => {
  inisialisasiImage();
  isPaused = true;
  resumeGame();
  gameLoop();
};

gameStart();
