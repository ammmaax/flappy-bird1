
function fly() {
    const bird = document.getElementById("bird");

    bird.style.transform = "translateY(-50px)";

    setTimeout(function() {
        bird.style.transform = "translateY(0)";
    }, 300);
}