
let score = 0;
let position = 0;

function fly() {
    const bird = document.getElementById("bird");

    position -= 50;
    bird.style.transform = `translateY(${position}px)`;

    score++;
    document.getElementById("score").textContent = score;

    setTimeout(function() {
        position += 50;
        bird.style.transform = `translateY(${position}px)`;
    }, 300);
}

function fall() {
    const bird = document.getElementById("bird");

    position += 5;
    bird.style.transform = `translateY(${position}px)`;
}

setInterval(fall, 500);