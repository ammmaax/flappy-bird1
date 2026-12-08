
let score = 0;
let position = 100;
let velocity = 0;
let pipes = [];
let gameInterval;
let pipeInterval;
let playing = false;

const bird = document.getElementById("bird");
const gameArea = document.getElementById("gameArea");

function fly() {
    if (playing) {
        velocity = -5;
    }
}

function startGame() {
    if (playing) return;

    playing = true;
    document.getElementById("startBtn").style.display = "none";
    document.getElementById("restartBtn").style.display = "none";
    document.getElementById("message").textContent = "Гра почалася!";

    gameInterval = setInterval(updateGame, 20);
    pipeInterval = setInterval(createPipe, 1500);
}

function createPipe() {
    let topHeight = Math.floor(Math.random() * 100) + 60;

    let topPipe = document.createElement("div");
    topPipe.className = "pipe";
    topPipe.style.height = topHeight + "px";
    topPipe.style.top = "0px";
    topPipe.style.left = "300px";

    let bottomPipe = document.createElement("div");
    bottomPipe.className = "pipe";
    bottomPipe.style.height = (350 - topHeight - 110) + "px";
    bottomPipe.style.bottom = "0px";
    bottomPipe.style.left = "300px";

    gameArea.appendChild(topPipe);
    gameArea.appendChild(bottomPipe);

    pipes.push({
        top: topPipe,
        bottom: bottomPipe,
        x: 300,
        topHeight: topHeight,
        passed: false
    });
}

function updateGame() {
    velocity += 0.3;
    position += velocity;

    bird.style.top = position + "px";

    for (let i = 0; i < pipes.length; i++) {
        let pipe = pipes[i];

        pipe.x -= 2;

        pipe.top.style.left = pipe.x + "px";
        pipe.bottom.style.left = pipe.x + "px";

        if (
            pipe.x < 85 &&
            pipe.x + 50 > 55 &&
            (position < pipe.topHeight ||
            position + 30 > pipe.topHeight + 110)
        ) {
            endGame();
            return;
        }

        if (pipe.x + 50 < 55 && !pipe.passed) {
            score++;
            pipe.passed = true;
            document.getElementById("score").textContent = score;
        }

        if (pipe.x < -50) {
            pipe.top.remove();
            pipe.bottom.remove();
            pipes.splice(i, 1);
            i--;
        }
    }

    if (position < 0 || position > 320) {
        endGame();
    }
}

function endGame() {
    playing = false;

    clearInterval(gameInterval);
    clearInterval(pipeInterval);

    document.getElementById("message").textContent = "Game Over!";
    document.getElementById("restartBtn").style.display = "inline-block";
}

function restartGame() {
    clearInterval(gameInterval);
    clearInterval(pipeInterval);

    pipes.forEach(pipe => {
        pipe.top.remove();
        pipe.bottom.remove();
    });

    pipes = [];
    score = 0;
    position = 100;
    velocity = 0;

    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent = "Гра почалася!";
    bird.style.top = position + "px";

    playing = false;
    startGame();
}

document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        event.preventDefault();
        fly();
    }
});