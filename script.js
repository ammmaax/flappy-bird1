
let score = 0;
let position = 100;

function fly() {
    position -= 40;

    if (position < 0) {
        position = 0;
    }

    document.getElementById("bird").style.top = position + "px";

    score++;
    document.getElementById("score").textContent = score;
}

function fall() {
    position += 5;

    if (position > 300) {
        position = 300;
    }

    document.getElementById("bird").style.top = position + "px";
}

setInterval(fall, 100);