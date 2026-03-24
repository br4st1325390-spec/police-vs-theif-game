const arena = document.getElementById("arena");
const prisonEl = document.getElementById("prison");
const goldEl = document.getElementById("gold");
const keyEl = document.getElementById("key");
const greenBallEl = document.getElementById("green-ball");
const goldBoxEl = document.getElementById("gold-box");
const toyElements = [
  document.getElementById("toy-1"),
  document.getElementById("toy-2"),
  document.getElementById("toy-3")
];
const trainEl = document.getElementById("train");
const hideBoxElements = [
  document.getElementById("hide-box-1"),
  document.getElementById("hide-box-2"),
  document.getElementById("hide-box-3")
];
const dogHomeEl = document.getElementById("dog-home");
const dogEl = document.getElementById("dog");
const messageEl = document.getElementById("message");
const roleEl = document.getElementById("role");
const levelEl = document.getElementById("level");
const timeEl = document.getElementById("time");
const goldProgressEl = document.getElementById("gold-progress");
const freeThievesEl = document.getElementById("free-thieves");
const jailedThievesEl = document.getElementById("jailed-thieves");
const keyStatusEl = document.getElementById("key-status");
const soundButton = document.getElementById("sound-button");
const pauseButton = document.getElementById("pause-button");
const restartButton = document.getElementById("restart-button");
const touchButtons = Array.from(document.querySelectorAll(".touch-button"));

const maxLevel = 10;
const startLevel = 1;
const goldPerLevel = 10;
const totalThieves = 5;
const totalPolice = 5;
const totalTime = 420;
const thiefSize = 42;
const policeSize = 42;
const goldSize = 28;
const keySize = 32;
const greenBallSize = 24;
const toySize = 26;
const goldBoxSize = 90;
const trainWidth = 560;
const trainHeight = 62;
const dogWidth = 34;
const dogHeight = 24;
const dogSleepTime = 20;
const dogAwakeTime = 60;
const playerSpeed = 13.5;
const teammateSpeed = 7.2;
const basePoliceSpeed = 1.55;
const dogSpeed = 2.9;
const thiefPowerChance = 0.65;
const thiefPowerPush = 90;
const dangerDistance = 90;
const escapeSpeedBoost = 1.35;
const chaseSirenDistance = 220;
const thiefCostumes = [
  ["#f4b942", "#fff0a6", "#5b3d00"],
  ["#ff7f50", "#ffd7b8", "#7d2f0f"],
  ["#ff4d6d", "#ffc2cf", "#6e1530"],
  ["#ff9f1c", "#ffe3a8", "#734600"],
  ["#8ac926", "#dbf7a5", "#2f5b00"],
  ["#2ec4b6", "#bff8f2", "#0d5751"],
  ["#1982c4", "#bee7ff", "#0a3f61"],
  ["#6a4c93", "#d9c8f3", "#2b1644"],
  ["#e76f51", "#ffd1c4", "#682515"],
  ["#2a9d8f", "#c6fbf1", "#114840"],
  ["#577590", "#d4e5f2", "#233446"],
  ["#f94144", "#ffc7c7", "#6d1718"],
  ["#f3722c", "#ffd9c2", "#6a2a09"],
  ["#f8961e", "#ffe0ac", "#6d4300"],
  ["#90be6d", "#edf7dd", "#385121"],
  ["#43aa8b", "#cef8e8", "#16503f"],
  ["#4d908e", "#d2f4f2", "#1d4342"],
  ["#277da1", "#c7ecfb", "#10364a"],
  ["#9b5de5", "#ead7ff", "#3b1f61"],
  ["#f15bb5", "#ffd7ec", "#6b1846"],
  ["#6bbf59", "#c8f08f", "#274c1e", "zombie"]
];
const policeCostumes = [
  ["#4b7bec", "#15315a", "#f7d154"],
  ["#3867d6", "#10264d", "#ffffff"],
  ["#1f6feb", "#0e2e66", "#ffdd57"],
  ["#4d96ff", "#163e7a", "#d9ecff"],
  ["#4361ee", "#152a6d", "#f1fa8c"],
  ["#3a86ff", "#0d3b8e", "#ffbe0b"],
  ["#0077b6", "#023e8a", "#caf0f8"],
  ["#118ab2", "#073b4c", "#ffd166"],
  ["#5c7aea", "#1d2d7b", "#f6f7fb"],
  ["#3f88c5", "#19324b", "#f4d35e"],
  ["#5a7ce2", "#1f3068", "#e0fbfc"],
  ["#577590", "#243746", "#f9c74f"],
  ["#277da1", "#12384a", "#f1faee"],
  ["#4d908e", "#1d4342", "#ffe66d"],
  ["#3d5a80", "#1c2d42", "#ee6c4d"],
  ["#264653", "#0f1d23", "#e9c46a"],
  ["#457b9d", "#1d3557", "#f1faee"],
  ["#5f6caf", "#2f355c", "#f7b801"],
  ["#22577a", "#16324f", "#80ed99"],
  ["#4895ef", "#193e67", "#ffd166"]
];
const dogCostumes = [
  ["#d62828", "#8d0801", "#8d0801"],
  ["#d62828", "#7f1d1d", "#7f1d1d"],
  ["#ef476f", "#a4133c", "#a4133c"],
  ["#ff595e", "#c1121f", "#c1121f"]
];

let gameState;
let pressedKeys = {};
let animationId = 0;
let lastTick = 0;
let secondTimer = 0;
let thiefElements = [];
let policeElements = [];
let audioContext = null;
let soundEnabled = true;
let sirenIntervalId = 0;
let sirenActive = false;
let lastBarkTime = 0;

function randomPlayerRole() {
  return "thief";
}

function resetGame() {
  buildCharacters();

  const arenaWidth = arena.clientWidth;
  const arenaHeight = arena.clientHeight;

  gameState = {
    running: true,
    paused: false,
    playerRole: randomPlayerRole(),
    playerThiefIndex: 0,
    playerPoliceIndex: 1,
    level: startLevel,
    timeLeft: totalTime,
    goldCollected: 0,
    hasKey: false,
    prisonEscapeUsed: false,
    greenBallHolderIndex: null,
    thieves: createThieves(arenaWidth, arenaHeight),
    police: createPolice(arenaWidth, arenaHeight),
    dog: { x: 42, y: 48 },
    dogMode: "sleeping",
    dogModeTime: dogSleepTime,
    hideBoxes: getHideBoxes(),
    goldBox: { x: arenaWidth - 160, y: 180 },
    toys: createLevelTenToys(arenaWidth, arenaHeight),
    greenBall: { x: arenaWidth / 2 - 12, y: arenaHeight / 2 - 12 },
    trainCountdown: 0,
    trainReady: false,
    gold: randomPosition(goldSize, goldSize),
    key: randomPosition(keySize, keySize),
    train: { x: 36, y: arenaHeight - 90 },
    prison: getPrisonBounds()
  };

  secondTimer = 0;
  lastTick = 0;

  if (gameState.level === maxLevel) {
    gameState.thieves.forEach((thief, index) => {
      const spawn = getFinalLevelThiefSpawn(index);
      thief.x = spawn.x;
      thief.y = spawn.y;
    });
  }

  hideMessage();
  spawnGold();
  spawnReviveKey();
  updatePlayerRoleStyles();
  updateHud();
  updatePauseButton();
  draw();
  cancelAnimationFrame(animationId);
  animationId = requestAnimationFrame(gameLoop);
  if (gameState.level === maxLevel) {
    showMessage("Level 10! Put the 3 toys on the gold box. Then wait 10 seconds for the train.");
  }
  updatePoliceSiren();
}

function buildCharacters() {
  thiefElements.forEach((element) => element.remove());
  policeElements.forEach((element) => element.remove());
  thiefElements = [];
  policeElements = [];

  for (let index = 0; index < totalThieves; index += 1) {
    const thief = document.createElement("div");
    thief.className = "character thief";
    thief.setAttribute("aria-label", `Thief ${index + 1}`);
    arena.appendChild(thief);
    thiefElements.push(thief);
  }

  for (let index = 0; index < totalPolice; index += 1) {
    const police = document.createElement("div");
    police.className = "character police";
    police.setAttribute("aria-label", `Police ${index + 1}`);
    arena.appendChild(police);
    policeElements.push(police);
  }

  applyCharacterCostumes();
}

function updatePlayerRoleStyles() {
  thiefElements.forEach((element, index) => {
    element.classList.toggle("player", gameState.playerRole === "thief" && index === gameState.playerThiefIndex);
  });

  policeElements.forEach((element, index) => {
    element.classList.toggle("player", gameState.playerRole === "police" && index === gameState.playerPoliceIndex);
  });

  dogEl.classList.toggle("player", gameState.playerRole === "dog");
}

function ensureAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      soundEnabled = false;
      updateSoundButton();
      return null;
    }
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function updateSoundButton() {
  soundButton.textContent = `Sound: ${soundEnabled ? "On" : "Off"}`;
}

function updatePauseButton() {
  pauseButton.textContent = gameState && gameState.paused ? "Resume" : "Pause";
}

function playTone(frequency, duration, type, volume, delay = 0) {
  if (!soundEnabled) {
    return;
  }

  const context = ensureAudioContext();
  if (!context) {
    return;
  }

  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  const startTime = context.currentTime + delay;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gainNode.gain.setValueAtTime(0.001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration);
}

function playGoldSound() {
  playTone(740, 0.12, "triangle", 0.08);
  playTone(940, 0.14, "triangle", 0.06, 0.08);
}

function playKeySound() {
  playTone(520, 0.1, "square", 0.07);
  playTone(660, 0.12, "square", 0.06, 0.06);
}

function playRescueSound() {
  playTone(500, 0.12, "sine", 0.06);
  playTone(650, 0.14, "sine", 0.06, 0.08);
  playTone(820, 0.18, "sine", 0.05, 0.16);
}

function playCaughtSound() {
  playTone(240, 0.14, "sawtooth", 0.07);
  playTone(180, 0.2, "sawtooth", 0.06, 0.08);
}

function playPushSound() {
  playTone(180, 0.08, "square", 0.05);
  playTone(140, 0.1, "square", 0.04, 0.05);
}

function playWinSound() {
  playTone(523, 0.12, "triangle", 0.06);
  playTone(659, 0.12, "triangle", 0.06, 0.12);
  playTone(784, 0.2, "triangle", 0.06, 0.24);
}

function playLoseSound() {
  playTone(330, 0.1, "sawtooth", 0.05);
  playTone(247, 0.14, "sawtooth", 0.05, 0.08);
  playTone(196, 0.22, "sawtooth", 0.05, 0.18);
}

function playDogBark() {
  playTone(240, 0.05, "square", 0.05);
  playTone(180, 0.08, "square", 0.04, 0.06);
}

function playPoliceSiren() {
  playTone(880, 0.18, "sawtooth", 0.03);
  playTone(660, 0.18, "sawtooth", 0.03, 0.2);
}

function startPoliceSiren() {
  if (!soundEnabled || sirenActive) {
    return;
  }

  sirenActive = true;
  ensureAudioContext();
  playPoliceSiren();
  sirenIntervalId = window.setInterval(() => {
    if (gameState && gameState.running && soundEnabled) {
      playPoliceSiren();
    }
  }, 900);
}

function stopPoliceSiren() {
  if (sirenIntervalId) {
    window.clearInterval(sirenIntervalId);
    sirenIntervalId = 0;
  }
  sirenActive = false;
}

function updatePoliceSiren() {
  if (!gameState || !gameState.running || !soundEnabled) {
    stopPoliceSiren();
    return;
  }

  const isChasing = gameState.police.some((officer) =>
    gameState.thieves.some(
      (thief) => !thief.jailed && distanceBetween(officer, thief) < chaseSirenDistance
    )
  );

  if (isChasing) {
    startPoliceSiren();
  } else {
    stopPoliceSiren();
  }
}

function applyCharacterCostumes() {
  const thiefChoices = shuffledCostumes(thiefCostumes);
  const policeChoices = shuffledCostumes(policeCostumes);
  const dogCostume = dogCostumes[Math.floor(Math.random() * dogCostumes.length)];

  thiefElements.forEach((element, index) => {
    const costume = thiefChoices[index % thiefChoices.length];
    setCostume(element, costume);
  });

  policeElements.forEach((element, index) => {
    const costume = policeChoices[index % policeChoices.length];
    setCostume(element, costume);
  });

  setDogCostume(dogCostume);
}

function shuffledCostumes(costumes) {
  const copy = [...costumes];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const temp = copy[index];
    copy[index] = copy[swapIndex];
    copy[swapIndex] = temp;
  }

  return copy;
}

function setCostume(element, costume) {
  element.style.setProperty("--costume-main", costume[0]);
  element.style.setProperty("--costume-detail", costume[1]);
  element.style.setProperty("--costume-accent", costume[2]);
  element.classList.toggle("zombie", costume[3] === "zombie");
}

function setDogCostume(costume) {
  dogEl.style.setProperty("--dog-main", costume[0]);
  dogEl.style.setProperty("--dog-ear", costume[1]);
  dogEl.style.setProperty("--dog-tail", costume[2]);
}

function createThieves(arenaWidth, arenaHeight) {
  return [
    { x: 80, y: arenaHeight - 100, jailed: false, aiTimer: 0, target: null, role: "gold", fleeTimer: 0, carryingToy: null, waitingRescue: false },
    { x: 160, y: arenaHeight - 140, jailed: false, aiTimer: 0, target: null, role: "rescue", fleeTimer: 0, carryingToy: null, waitingRescue: false },
    { x: 120, y: arenaHeight - 200, jailed: false, aiTimer: 0, target: null, role: "rescue", fleeTimer: 0, carryingToy: null, waitingRescue: false },
    { x: 220, y: arenaHeight - 90, jailed: false, aiTimer: 0, target: null, role: "gold", fleeTimer: 0, carryingToy: null, waitingRescue: false },
    { x: 300, y: arenaHeight - 150, jailed: false, aiTimer: 0, target: null, role: "gold", fleeTimer: 0, carryingToy: null, waitingRescue: false }
  ];
}

function createPolice(arenaWidth) {
  return Array.from({ length: totalPolice }, (_, index) => ({
    x: arenaWidth - 120 - index * 55,
    y: 80 + index * 70
  }));
}

function createLevelTenToys(arenaWidth, arenaHeight) {
  return [
    { x: 120, y: 110, delivered: false, carriedBy: null },
    { x: 240, y: arenaHeight - 160, delivered: false, carriedBy: null },
    { x: 420, y: 210, delivered: false, carriedBy: null }
  ];
}

function getPrisonBounds() {
  return {
    x: arena.clientWidth - 204,
    y: 24,
    width: 180,
    height: 120
  };
}

function getHideBoxes() {
  return hideBoxElements.map((element) => ({
    x: element.offsetLeft,
    y: element.offsetTop,
    width: element.offsetWidth,
    height: element.offsetHeight
  }));
}

function randomPosition(width, height) {
  const prison = getPrisonBounds();
  let position = { x: 20, y: 20 };

  for (let tries = 0; tries < 30; tries += 1) {
    position = {
      x: Math.max(10, Math.random() * (arena.clientWidth - width - 20)),
      y: Math.max(10, Math.random() * (arena.clientHeight - height - 20))
    };

    if (!overlapsRect(position, width, height, prison)) {
      break;
    }
  }

  return position;
}

function overlapsRect(position, width, height, rect) {
  return (
    position.x < rect.x + rect.width &&
    position.x + width > rect.x &&
    position.y < rect.y + rect.height &&
    position.y + height > rect.y
  );
}

function keepPoliceOutOfTrain(police) {
  if (gameState.level !== maxLevel || !gameState.trainReady) {
    return;
  }

  const trainZone = {
    x: gameState.train.x,
    y: gameState.train.y,
    width: trainWidth,
    height: trainHeight
  };

  if (!overlapsRect(police, policeSize, policeSize, trainZone)) {
    return;
  }

  police.x = clamp(gameState.train.x + trainWidth + 8, 0, arena.clientWidth - policeSize);
}

function spawnGold() {
  gameState.gold = randomPosition(goldSize, goldSize);
  goldEl.classList.remove("hidden");
}

function spawnReviveKey() {
  gameState.key = randomPosition(keySize, keySize);
  keyEl.classList.remove("hidden");
}

function removeReviveKey() {
  keyEl.classList.add("hidden");
}

function updateHud() {
  const freeCount = gameState.thieves.filter((thief) => !thief.jailed).length;
  const jailedCount = totalThieves - freeCount;
  roleEl.textContent =
    gameState.playerRole === "thief" ? "Thief" : gameState.playerRole === "police" ? "Police" : "Dog";
  levelEl.textContent = `${gameState.level} / ${maxLevel}`;
  timeEl.textContent = formatTime(gameState.timeLeft);
  goldProgressEl.textContent = `${gameState.goldCollected} / ${goldPerLevel}`;
  freeThievesEl.textContent = `${freeCount} / ${totalThieves}`;
  jailedThievesEl.textContent = String(jailedCount);
  keyStatusEl.textContent = gameState.hasKey ? "Yes" : "No";
}

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function draw() {
  goldEl.classList.toggle("hidden", gameState.level === maxLevel);
  prisonEl.classList.toggle("hidden-level", gameState.level === maxLevel);
  gameState.thieves.forEach((thief, index) => {
    const thiefEl = thiefElements[index];
    thiefEl.style.left = `${thief.x}px`;
    thiefEl.style.top = `${thief.y}px`;
    thiefEl.classList.toggle("jailed", thief.jailed);
    thiefEl.classList.toggle("caught-level-ten", thief.waitingRescue);
    thiefEl.style.opacity = thief.hidden ? "0.35" : "";
  });

  gameState.police.forEach((officer, index) => {
    policeElements[index].style.left = `${officer.x}px`;
    policeElements[index].style.top = `${officer.y}px`;
    policeElements[index].classList.remove("fallen");
    policeElements[index].classList.toggle("big", gameState.level === maxLevel && index === totalPolice - 1);
  });

  goldEl.style.left = `${gameState.gold.x}px`;
  goldEl.style.top = `${gameState.gold.y}px`;
  keyEl.style.left = `${gameState.key.x}px`;
  keyEl.style.top = `${gameState.key.y}px`;
  greenBallEl.style.left = `${gameState.greenBall.x}px`;
  greenBallEl.style.top = `${gameState.greenBall.y}px`;
  greenBallEl.classList.toggle("hidden", gameState.level !== maxLevel || gameState.greenBallHolderIndex !== null);
  goldBoxEl.style.left = `${gameState.goldBox.x}px`;
  goldBoxEl.style.top = `${gameState.goldBox.y}px`;
  goldBoxEl.classList.toggle("hidden", gameState.level !== maxLevel);
  toyElements.forEach((element, index) => {
    const toy = gameState.toys[index];
    element.style.left = `${toy.x}px`;
    element.style.top = `${toy.y}px`;
    element.classList.toggle("hidden", gameState.level !== maxLevel);
  });
  trainEl.style.left = `${gameState.train.x}px`;
  trainEl.style.top = `${gameState.train.y}px`;
  trainEl.classList.toggle("hidden", gameState.level !== maxLevel || !gameState.trainReady);
  dogEl.style.left = `${gameState.dog.x}px`;
  dogEl.style.top = `${gameState.dog.y}px`;
  dogEl.classList.toggle("sleeping", gameState.dogMode === "sleeping");
  dogEl.classList.remove("fallen");
}

function gameLoop(timestamp) {
  if (!gameState.running) {
    return;
  }

  if (gameState.paused) {
    lastTick = timestamp;
    animationId = requestAnimationFrame(gameLoop);
    return;
  }

  if (!lastTick) {
    lastTick = timestamp;
  }

  const delta = timestamp - lastTick;
  lastTick = timestamp;
  secondTimer += delta;

  updatePlayerThief();
  updatePlayerPolice();
  updatePlayerDog();
  updateTeammates();
  updateHiddenThieves();
  updatePolice();
  updateDog();
  updatePoliceSiren();
  updateLevelTenToys();
  updateGreenBall();
  checkGoldPickup();
  checkReviveKeyPickup();
  checkGreenBallPickup();
  checkGreenBallRescue();
  checkPrisonRescue();
  checkTrainEscape();
  checkCaught();
  checkDogCatch();

  if (secondTimer >= 1000) {
    const secondsPassed = Math.floor(secondTimer / 1000);
    secondTimer -= secondsPassed * 1000;
    gameState.timeLeft = Math.max(0, gameState.timeLeft - secondsPassed);
    updateDogMode(secondsPassed);
    updateTrainCountdown(secondsPassed);
    updateHud();

    if (gameState.timeLeft === 0) {
      endGame("Time is over. Police win.");
      return;
    }
  }

  draw();
  animationId = requestAnimationFrame(gameLoop);
}

function updatePlayerThief() {
  if (gameState.playerRole !== "thief") {
    return;
  }

  ensureFreePlayerThief();
  const player = gameState.thieves[gameState.playerThiefIndex];
  if (player.jailed) {
    return;
  }

  let nextX = player.x;
  let nextY = player.y;

  if (pressedKeys.ArrowLeft || pressedKeys.a) nextX -= playerSpeed;
  if (pressedKeys.ArrowRight || pressedKeys.d) nextX += playerSpeed;
  if (pressedKeys.ArrowUp || pressedKeys.w) nextY -= playerSpeed;
  if (pressedKeys.ArrowDown || pressedKeys.s) nextY += playerSpeed;

  player.x = clamp(nextX, 0, arena.clientWidth - thiefSize);
  player.y = clamp(nextY, 0, arena.clientHeight - thiefSize);
}

function ensureFreePlayerThief() {
  const currentPlayer = gameState.thieves[gameState.playerThiefIndex];
  if (currentPlayer && !currentPlayer.jailed) {
    return;
  }

  const nextFreeIndex = gameState.thieves.findIndex((thief) => !thief.jailed);
  if (nextFreeIndex !== -1) {
    gameState.playerThiefIndex = nextFreeIndex;
    updatePlayerRoleStyles();
    showMessage("You are now another free thief.");
  }
}

function updatePlayerPolice() {
  if (gameState.playerRole !== "police") {
    return;
  }

  const playerPolice = gameState.police[gameState.playerPoliceIndex];
  if (!playerPolice) {
    return;
  }

  let nextX = playerPolice.x;
  let nextY = playerPolice.y;

  if (pressedKeys.ArrowLeft || pressedKeys.a) nextX -= playerSpeed;
  if (pressedKeys.ArrowRight || pressedKeys.d) nextX += playerSpeed;
  if (pressedKeys.ArrowUp || pressedKeys.w) nextY -= playerSpeed;
  if (pressedKeys.ArrowDown || pressedKeys.s) nextY += playerSpeed;

  playerPolice.x = clamp(nextX, 0, arena.clientWidth - policeSize);
  playerPolice.y = clamp(nextY, 0, arena.clientHeight - policeSize);
  keepPoliceOutOfTrain(playerPolice);
}

function updatePlayerDog() {
  if (gameState.playerRole !== "dog" || gameState.dogMode === "sleeping") {
    return;
  }

  let nextX = gameState.dog.x;
  let nextY = gameState.dog.y;

  if (pressedKeys.ArrowLeft || pressedKeys.a) nextX -= playerSpeed;
  if (pressedKeys.ArrowRight || pressedKeys.d) nextX += playerSpeed;
  if (pressedKeys.ArrowUp || pressedKeys.w) nextY -= playerSpeed;
  if (pressedKeys.ArrowDown || pressedKeys.s) nextY += playerSpeed;

  gameState.dog.x = clamp(nextX, 0, arena.clientWidth - dogWidth);
  gameState.dog.y = clamp(nextY, 0, arena.clientHeight - dogHeight);
}

function updateTeammates() {
  gameState.thieves.forEach((thief, index) => {
    if (gameState.playerRole === "thief" && index === gameState.playerThiefIndex) {
      return;
    }

    if (thief.jailed) {
      return;
    }

    const nearbyPolice = findNearbyPolice(thief);
    if (nearbyPolice || thief.fleeTimer > 0) {
      thief.fleeTimer = Math.max(thief.fleeTimer - 1, 0);
      if (nearbyPolice) {
        thief.fleeTimer = 8;
      }
      runAwayFromPolice(thief, nearbyPolice);
      return;
    }

    thief.aiTimer -= 1;
    if (thief.aiTimer <= 0 || !thief.target) {
      thief.target = pickTeammateTarget(thief);
      thief.aiTimer = 50 + Math.floor(Math.random() * 40);
    }

    moveTowards(thief, thief.target, teammateSpeed, thiefSize);
  });
}

function pickTeammateTarget(thief) {
  if (gameState.level === maxLevel) {
    return pickFinalLevelTarget(thief);
  }

  if (thief.role === "rescue") {
    return pickRescueTarget();
  }

  return pickGoldTarget(thief);
}

function pickFinalLevelTarget(thief) {
  if (thief.role === "rescue") {
    const waitingThief = gameState.thieves.find((teamThief) => teamThief.waitingRescue);
    if (gameState.greenBallHolderIndex !== null && waitingThief) {
      return { x: waitingThief.x, y: waitingThief.y };
    }

    if (gameState.greenBallHolderIndex === null) {
      return { x: gameState.greenBall.x, y: gameState.greenBall.y };
    }
  }

  if (thief.carryingToy !== null && thief.carryingToy !== undefined) {
    return {
      x: gameState.goldBox.x + 20,
      y: gameState.goldBox.y + 20
    };
  }

  const availableToy = gameState.toys.find((toy) => !toy.delivered && toy.carriedBy === null);
  if (availableToy) {
    return { x: availableToy.x, y: availableToy.y };
  }

  if (gameState.trainReady) {
    return { x: gameState.train.x + 30, y: gameState.train.y };
  }

  return { x: gameState.goldBox.x, y: gameState.goldBox.y };
}

function pickRescueTarget() {
  const jailedThief = gameState.thieves.find((thief) => thief.jailed);

  if (gameState.hasKey && jailedThief) {
    return {
      x: gameState.prison.x - 36,
      y: gameState.prison.y + gameState.prison.height / 2
    };
  }

  if (!gameState.hasKey) {
    return { x: gameState.key.x, y: gameState.key.y };
  }

  return randomPosition(thiefSize, thiefSize);
}

function pickGoldTarget(thief) {
  const goldDistance = distanceBetween(thief, gameState.gold);

  if (goldDistance < 260 || Math.random() < 0.7) {
    return { x: gameState.gold.x, y: gameState.gold.y };
  }

  return randomPosition(thiefSize, thiefSize);
}

function updatePolice() {
  gameState.police.forEach((officer, index) => {
    if (index === 0) {
      updateGuardPolice(officer);
      return;
    }

    if (gameState.playerRole === "police" && index === gameState.playerPoliceIndex) {
      return;
    }

    const target = findNearestFreeThief(officer);
    if (!target) {
      return;
    }

    moveTowards(officer, target, getPoliceSpeed(), policeSize);
    keepPoliceOutOfTrain(officer);
  });
}

function updateGuardPolice(officer) {
  if (gameState.level === maxLevel) {
    moveTowards(officer, { x: arena.clientWidth - 160, y: 120 }, Math.max(1.2, getPoliceSpeed() - 0.4), policeSize);
    keepPoliceOutOfTrain(officer);
    return;
  }

  const guardSpot = {
    x: gameState.prison.x - 64,
    y: gameState.prison.y + gameState.prison.height / 2 - policeSize / 2
  };
  const prisonTarget = gameState.thieves.find(
    (thief) => !thief.jailed && !thief.hidden && distanceBetween(thief, guardSpot) < 180
  );

  if (prisonTarget) {
    moveTowards(officer, prisonTarget, getPoliceSpeed(), policeSize);
    return;
  }

  moveTowards(officer, guardSpot, Math.max(1.2, getPoliceSpeed() - 0.4), policeSize);
  keepPoliceOutOfTrain(officer);
}

function getPoliceSpeed() {
  return basePoliceSpeed + (gameState.level - 1) * 0.18;
}

function updateDog() {
  if (gameState.playerRole === "dog") {
    if (gameState.dogMode === "sleeping") {
      gameState.dog.x = 42;
      gameState.dog.y = 48;
    }
    return;
  }

  if (gameState.dogMode === "sleeping") {
    gameState.dog.x = 42;
    gameState.dog.y = 48;
    return;
  }

  const target = findDogTarget();
  if (!target) {
    return;
  }

  moveTowards(gameState.dog, target, dogSpeed + (gameState.level - 1) * 0.1, dogWidth);
  gameState.dog.y = clamp(gameState.dog.y, 0, arena.clientHeight - dogHeight);
  maybeBark(target);
}

function maybeBark(target) {
  if (!soundEnabled || !gameState.running) {
    return;
  }

  const now = Date.now();
  if (now - lastBarkTime < 1100) {
    return;
  }

  if (distanceBetween(gameState.dog, target) < 160) {
    lastBarkTime = now;
    playDogBark();
  }
}

function updateDogMode(secondsPassed) {
  gameState.dogModeTime -= secondsPassed;

  if (gameState.dogModeTime > 0) {
    return;
  }

  if (gameState.dogMode === "sleeping") {
    gameState.dogMode = "awake";
    gameState.dogModeTime = dogAwakeTime;
    showMessage("The police dog woke up!");
    return;
  }

  gameState.dogMode = "sleeping";
  gameState.dogModeTime = dogSleepTime;
  gameState.dog.x = 42;
  gameState.dog.y = 48;
  showMessage("The police dog went back home to sleep.");
}

function findDogTarget() {
  const freeThieves = gameState.thieves.filter((thief) => !thief.jailed && !thief.hidden);
  if (freeThieves.length > 0) {
    const nearestThief = freeThieves.reduce((nearest, thief) => {
      if (!nearest) {
        return thief;
      }

      return distanceBetween(gameState.dog, thief) < distanceBetween(gameState.dog, nearest) ? thief : nearest;
    }, null);

    if (nearestThief && distanceBetween(gameState.dog, nearestThief) < 220) {
      return nearestThief;
    }
  }

  return gameState.police[0] || null;
}

function findNearestFreeThief(officer) {
  const freeThieves = gameState.thieves.filter((thief) => !thief.jailed && !thief.hidden);
  if (freeThieves.length === 0) {
    return null;
  }

  return freeThieves.reduce((nearest, thief) => {
    if (!nearest) {
      return thief;
    }

    return distanceBetween(officer, thief) < distanceBetween(officer, nearest) ? thief : nearest;
  }, null);
}

function findNearbyPolice(thief) {
  return gameState.police.find((officer) => distanceBetween(officer, thief) < dangerDistance) || null;
}

function runAwayFromPolice(thief, officer) {
  if (!officer) {
    thief.target = null;
    return;
  }

  const dx = thief.x - officer.x;
  const dy = thief.y - officer.y;
  const distance = Math.hypot(dx, dy) || 1;
  thief.x = clamp(thief.x + (dx / distance) * teammateSpeed * escapeSpeedBoost, 0, arena.clientWidth - thiefSize);
  thief.y = clamp(thief.y + (dy / distance) * teammateSpeed * escapeSpeedBoost, 0, arena.clientHeight - thiefSize);
  thief.aiTimer = 18;
  thief.target = {
    x: clamp(thief.x + (dx / distance) * 70, 0, arena.clientWidth - thiefSize),
    y: clamp(thief.y + (dy / distance) * 70, 0, arena.clientHeight - thiefSize)
  };
}

function moveTowards(character, target, speed, size) {
  const dx = target.x - character.x;
  const dy = target.y - character.y;
  const distance = Math.hypot(dx, dy) || 1;
  const step = Math.min(speed, distance);
  character.x = clamp(character.x + (dx / distance) * step, 0, arena.clientWidth - size);
  character.y = clamp(character.y + (dy / distance) * step, 0, arena.clientHeight - size);
}

function distanceBetween(first, second) {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

function checkGoldPickup() {
  if (gameState.level === maxLevel) {
    return;
  }

  const collector = gameState.thieves.find((thief) => !thief.jailed && isTouching(thief, thiefSize, gameState.gold, goldSize));
  if (!collector) {
    return;
  }

  gameState.goldCollected += 1;
  updateHud();
  playGoldSound();

  if (gameState.goldCollected >= goldPerLevel) {
    finishLevel();
    return;
  }

  spawnGold();
  showMessage(`Gold collected! ${goldPerLevel - gameState.goldCollected} more to go.`);
}

function checkReviveKeyPickup() {
  if (gameState.hasKey) {
    removeReviveKey();
    return;
  }

  const collector = gameState.thieves.find((thief) => !thief.jailed && isTouching(thief, thiefSize, gameState.key, keySize));
  if (!collector) {
    return;
  }

  gameState.hasKey = true;
  removeReviveKey();
  updateHud();
  playKeySound();
  showMessage("Your thief team picked up the revive key.");
}

function checkTrainEscape() {
  if (gameState.level !== maxLevel || !gameState.trainReady) {
    return;
  }

  const thievesOnTrain = gameState.thieves.filter(
    (thief) => !thief.jailed && isTouching(thief, thiefSize, gameState.train, trainWidth)
  );
  if (thievesOnTrain.length < totalThieves) {
    return;
  }

  endGame("You win! All 4 thieves escaped on the train.");
}

function updateLevelTenToys() {
  if (gameState.level !== maxLevel) {
    return;
  }

  gameState.toys.forEach((toy, toyIndex) => {
    if (toy.delivered) {
      const slot = getGoldBoxToySlot(toyIndex);
      toy.x = slot.x;
      toy.y = slot.y;
      return;
    }

    if (toy.carriedBy !== null) {
      const carrier = gameState.thieves[toy.carriedBy];
      if (!carrier || carrier.jailed) {
        toy.carriedBy = null;
        return;
      }

      toy.x = carrier.x + 8;
      toy.y = carrier.y - 12;

      if (overlapsRect(carrier, thiefSize, thiefSize, {
        x: gameState.goldBox.x,
        y: gameState.goldBox.y,
        width: goldBoxSize,
        height: goldBoxSize
      })) {
        toy.delivered = true;
        toy.carriedBy = null;
        carrier.carryingToy = null;
        const slot = getGoldBoxToySlot(toyIndex);
        toy.x = slot.x;
        toy.y = slot.y;
        playGoldSound();
        showMessage("A toy was placed on the gold box!");

        if (gameState.toys.every((item) => item.delivered) && !gameState.trainReady && gameState.trainCountdown === 0) {
          gameState.trainCountdown = 10;
          showMessage("All toys are ready. The train comes in 10 seconds!");
        }
      }

      return;
    }

    const collectorIndex = gameState.thieves.findIndex(
      (thief) => !thief.jailed && thief.carryingToy === null && isTouching(thief, thiefSize, toy, toySize)
    );
    if (collectorIndex !== -1) {
      toy.carriedBy = collectorIndex;
      gameState.thieves[collectorIndex].carryingToy = toyIndex;
      showMessage("A thief picked up a toy.");
    }
  });
}

function updateGreenBall() {
  if (gameState.level !== maxLevel || gameState.greenBallHolderIndex === null) {
    return;
  }

  const holder = gameState.thieves[gameState.greenBallHolderIndex];
  if (!holder || holder.jailed) {
    gameState.greenBallHolderIndex = null;
    return;
  }

  gameState.greenBall.x = holder.x + 10;
  gameState.greenBall.y = holder.y - 10;
}

function getGoldBoxToySlot(index) {
  const slots = [
    { x: gameState.goldBox.x + 12, y: gameState.goldBox.y + 16 },
    { x: gameState.goldBox.x + 32, y: gameState.goldBox.y + 34 },
    { x: gameState.goldBox.x + 52, y: gameState.goldBox.y + 18 }
  ];

  return slots[index] || slots[0];
}

function updateTrainCountdown(secondsPassed) {
  if (gameState.level !== maxLevel || gameState.trainReady || gameState.trainCountdown <= 0) {
    return;
  }

  gameState.trainCountdown = Math.max(0, gameState.trainCountdown - secondsPassed);
  if (gameState.trainCountdown === 0) {
    gameState.trainReady = true;
    showMessage("The train arrived! Run to escape!");
  }
}

function checkPrisonRescue() {
  if (gameState.level === maxLevel) {
    return;
  }

  if (!gameState.hasKey) {
    return;
  }

  const rescuer = gameState.thieves.find((thief) => !thief.jailed && overlapsRect(thief, thiefSize, thiefSize, gameState.prison));
  const jailedThief = gameState.thieves.find((thief) => thief.jailed);
  if (!rescuer || !jailedThief) {
    return;
  }

  jailedThief.jailed = false;
  jailedThief.x = gameState.prison.x - 70;
  jailedThief.y = gameState.prison.y + 20 + Math.random() * 60;
  gameState.hasKey = false;
  spawnReviveKey();
  updateHud();
  playRescueSound();
  showMessage("A thief was saved from prison!");
}

function checkCaught() {
  gameState.police.forEach((officer) => {
    gameState.thieves.forEach((thief, index) => {
      if (thief.jailed || thief.hidden || isThiefSafeOnTrain(thief) || !isTouching(officer, policeSize, thief, thiefSize)) {
        return;
      }

      if (tryThiefPower(thief, officer)) {
        return;
      }

      jailThief(index);
    });
  });
}

function checkDogCatch() {
  gameState.thieves.forEach((thief, index) => {
    if (thief.jailed || thief.hidden || isThiefSafeOnTrain(thief) || !isTouching(gameState.dog, dogWidth, thief, thiefSize)) {
      return;
    }

    if (tryThiefPower(thief, gameState.dog, dogWidth, dogHeight)) {
      return;
    }

    jailThief(index);
  });
}

function tryThiefPower(thief, officer, targetWidth = policeSize, targetHeight = policeSize) {
  if (Math.random() > thiefPowerChance) {
    return false;
  }

  const dx = officer.x - thief.x;
  const dy = officer.y - thief.y;
  const distance = Math.hypot(dx, dy) || 1;
  officer.x = clamp(officer.x + (dx / distance) * thiefPowerPush, 0, arena.clientWidth - targetWidth);
  officer.y = clamp(officer.y + (dy / distance) * thiefPowerPush, 0, arena.clientHeight - targetHeight);
  playPushSound();
  showMessage("Strong thief push! The police team got knocked back.");
  return true;
}

function jailThief(index) {
  const thief = gameState.thieves[index];
  if (thief.jailed) {
    return;
  }

  const wasPlayerThief = gameState.playerRole === "thief" && index === gameState.playerThiefIndex;

  if (thief.carryingToy !== null && thief.carryingToy !== undefined) {
    const toy = gameState.toys[thief.carryingToy];
    if (toy && !toy.delivered) {
      toy.carriedBy = null;
      toy.x = thief.x;
      toy.y = thief.y;
    }
    thief.carryingToy = null;
  }

  if (gameState.greenBallHolderIndex === index) {
    gameState.greenBallHolderIndex = null;
    gameState.greenBall.x = thief.x;
    gameState.greenBall.y = thief.y;
  }

  if (gameState.level === maxLevel) {
    thief.jailed = true;
    thief.waitingRescue = true;
    thief.hidden = false;
    thief.target = null;
    thief.aiTimer = 0;
    updateHud();
    playCaughtSound();
    showMessage("A thief was caught. Use the green ball to save them!");

    if (wasPlayerThief) {
      ensureFreePlayerThief();
    }

    return;
  }

  thief.jailed = true;
  thief.hidden = false;
  const slot = getPrisonSlot(index);
  thief.x = slot.x;
  thief.y = slot.y;
  thief.target = null;
  thief.aiTimer = 0;
  updateHud();
  playCaughtSound();

  if (gameState.thieves.every((teamThief) => teamThief.jailed)) {
    if (!gameState.prisonEscapeUsed) {
      useLastPrisonEscape();
      return;
    }

    endGame("All thieves are in prison. Police win.");
    return;
  }

  if (wasPlayerThief) {
    showMessage("You got caught. Use the revive key to save your team.");
  } else {
    showMessage("A thief was caught and taken to prison.");
  }

  if (wasPlayerThief) {
    ensureFreePlayerThief();
  }
}

function getPrisonSlot(index) {
  const slots = [
    { x: gameState.prison.x + 20, y: gameState.prison.y + 28 },
    { x: gameState.prison.x + 80, y: gameState.prison.y + 28 },
    { x: gameState.prison.x + 20, y: gameState.prison.y + 72 },
    { x: gameState.prison.x + 80, y: gameState.prison.y + 72 },
    { x: gameState.prison.x + 50, y: gameState.prison.y + 50 }
  ];

  return slots[index % slots.length];
}

function isThiefSafeOnTrain(thief) {
  return gameState.level === maxLevel && gameState.trainReady && isTouching(thief, thiefSize, gameState.train, trainWidth);
}

function checkGreenBallPickup() {
  if (gameState.level !== maxLevel || gameState.greenBallHolderIndex !== null) {
    return;
  }

  const collectorIndex = gameState.thieves.findIndex(
    (thief) => !thief.jailed && isTouching(thief, thiefSize, gameState.greenBall, greenBallSize)
  );
  if (collectorIndex !== -1) {
    gameState.greenBallHolderIndex = collectorIndex;
    showMessage("A thief picked up the green ball.");
  }
}

function checkGreenBallRescue() {
  if (gameState.level !== maxLevel || gameState.greenBallHolderIndex === null) {
    return;
  }

  const holder = gameState.thieves[gameState.greenBallHolderIndex];
  const caughtIndex = gameState.thieves.findIndex(
    (thief) => thief.waitingRescue && isTouching(holder, thiefSize, thief, thiefSize)
  );
  if (caughtIndex === -1) {
    return;
  }

  const rescuedThief = gameState.thieves[caughtIndex];
  rescuedThief.jailed = false;
  rescuedThief.waitingRescue = false;
  rescuedThief.hidden = false;
  rescuedThief.aiTimer = 0;
  rescuedThief.target = null;
  gameState.greenBallHolderIndex = null;
  gameState.greenBall = randomPosition(greenBallSize, greenBallSize);
  playRescueSound();
  showMessage("A thief was saved with the green ball!");
}

function useLastPrisonEscape() {
  gameState.prisonEscapeUsed = true;

  const escapeSpots = [
    { x: Math.max(20, gameState.prison.x - 110), y: Math.min(arena.clientHeight - thiefSize, gameState.prison.y + gameState.prison.height + 10) },
    { x: Math.max(20, gameState.prison.x - 60), y: Math.min(arena.clientHeight - thiefSize, gameState.prison.y + gameState.prison.height + 40) },
    { x: Math.max(20, gameState.prison.x - 150), y: Math.min(arena.clientHeight - thiefSize, gameState.prison.y + gameState.prison.height + 55) },
    { x: Math.max(20, gameState.prison.x - 95), y: Math.min(arena.clientHeight - thiefSize, gameState.prison.y + gameState.prison.height + 85) },
    { x: Math.max(20, gameState.prison.x - 180), y: Math.min(arena.clientHeight - thiefSize, gameState.prison.y + gameState.prison.height + 35) }
  ];

  gameState.thieves.forEach((thief, index) => {
    thief.jailed = false;
    thief.hidden = false;
    thief.waitingRescue = false;
    thief.x = escapeSpots[index].x;
    thief.y = escapeSpots[index].y;
    thief.aiTimer = 0;
    thief.target = null;
  });
  gameState.playerThiefIndex = 0;

  updateHud();
  updatePlayerRoleStyles();
  playRescueSound();
  showMessage("Last chance! All thieves escaped from prison.");
}

function isTouching(first, firstSize, second, secondSize) {
  return (
    first.x < second.x + secondSize &&
    first.x + firstSize > second.x &&
    first.y < second.y + secondSize &&
    first.y + firstSize > second.y
  );
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function showMessage(text) {
  messageEl.textContent = text;
  messageEl.classList.remove("hidden");
  window.clearTimeout(showMessage.timeoutId);
  showMessage.timeoutId = window.setTimeout(() => {
    if (gameState.running) {
      hideMessage();
    }
  }, 1600);
}

function hideMessage() {
  messageEl.classList.add("hidden");
}

function endGame(text) {
  gameState.running = false;
  stopPoliceSiren();
  if (text.includes("win")) {
    playWinSound();
  } else {
    playLoseSound();
  }
  showMessage(text);
  window.clearTimeout(showMessage.timeoutId);
  messageEl.classList.remove("hidden");
  cancelAnimationFrame(animationId);
}

function finishLevel() {
  if (gameState.level >= maxLevel) {
    endGame("Level 10! Put the 3 toys on the gold box.");
    return;
  }

  gameState.level += 1;
  gameState.goldCollected = 0;
  gameState.hasKey = false;
  gameState.greenBallHolderIndex = null;
  gameState.playerThiefIndex = 0;
  gameState.thieves.forEach((thief, index) => {
    thief.jailed = false;
    thief.hidden = false;
    thief.waitingRescue = false;
    thief.aiTimer = 0;
    thief.target = null;
    const spawn = gameState.level + 1 === maxLevel ? getFinalLevelThiefSpawn(index) : getThiefSpawn(index);
    thief.x = spawn.x;
    thief.y = spawn.y;
  });
  gameState.police = createPolice(arena.clientWidth);
  gameState.dog = { x: 42, y: 48 };
  gameState.dogMode = "sleeping";
  gameState.dogModeTime = dogSleepTime;
  gameState.prisonEscapeUsed = false;
  gameState.hideBoxes = getHideBoxes();
  gameState.toys = createLevelTenToys(arena.clientWidth, arena.clientHeight);
  gameState.greenBall = { x: arena.clientWidth / 2 - 12, y: arena.clientHeight / 2 - 12 };
  gameState.trainCountdown = 0;
  gameState.trainReady = false;
  applyCharacterCostumes();
  updatePlayerRoleStyles();
  spawnGold();
  spawnReviveKey();
  updateHud();
  playWinSound();
  showMessage(
    gameState.level === maxLevel
      ? "Level 10! Put the 3 toys on the gold box. Then wait 10 seconds for the train."
      : `Level ${gameState.level}! The police is faster now!`
  );
  updatePoliceSiren();
}

function updateHiddenThieves() {
  gameState.thieves.forEach((thief) => {
    thief.hidden = !thief.jailed && gameState.hideBoxes.some((box) => overlapsRect(thief, thiefSize, thiefSize, box));
  });
}

function getThiefSpawn(index) {
  const arenaHeight = arena.clientHeight;
  const spawns = [
    { x: 80, y: arenaHeight - 100 },
    { x: 160, y: arenaHeight - 140 },
    { x: 120, y: arenaHeight - 200 },
    { x: 220, y: arenaHeight - 90 },
    { x: 300, y: arenaHeight - 150 }
  ];

  return spawns[index] || spawns[0];
}

function getFinalLevelThiefSpawn(index) {
  const arenaHeight = arena.clientHeight;
  const spawns = [
    { x: arena.clientWidth - 220, y: arenaHeight - 120 },
    { x: arena.clientWidth - 280, y: arenaHeight - 180 },
    { x: arena.clientWidth - 170, y: arenaHeight - 230 },
    { x: arena.clientWidth - 330, y: arenaHeight - 100 },
    { x: arena.clientWidth - 250, y: arenaHeight - 260 }
  ];

  return spawns[index] || spawns[0];
}

window.addEventListener("keydown", (event) => {
  ensureAudioContext();
  pressedKeys[event.key] = true;
});

window.addEventListener("keyup", (event) => {
  pressedKeys[event.key] = false;
});

touchButtons.forEach((button) => {
  const key = button.dataset.key;

  const press = (event) => {
    event.preventDefault();
    ensureAudioContext();
    pressedKeys[key] = true;
  };

  const release = (event) => {
    event.preventDefault();
    pressedKeys[key] = false;
  };

  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
});

window.addEventListener("resize", () => {
  if (!gameState) {
    return;
  }

  gameState.prison = getPrisonBounds();
  gameState.hideBoxes = getHideBoxes();
  draw();
});

restartButton.addEventListener("click", resetGame);
soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  updateSoundButton();
  if (soundEnabled) {
    ensureAudioContext();
    playTone(660, 0.08, "triangle", 0.05);
    updatePoliceSiren();
  } else {
    stopPoliceSiren();
  }
});
pauseButton.addEventListener("click", () => {
  if (!gameState || !gameState.running) {
    return;
  }

  gameState.paused = !gameState.paused;
  updatePauseButton();
  if (gameState.paused) {
    showMessage("Game paused.");
  } else {
    hideMessage();
  }
});

updateSoundButton();
resetGame();
