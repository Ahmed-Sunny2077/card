const text = "broooo ur birthday is hereeee onk wait er por finally btw niche ekta choto surprise ase tap kore khule nao";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}
typeWriter();

const balloonArea = document.querySelector(".balloons");

function createBalloon() {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.background = `hsl(${Math.random()*360}, 80%, 70%)`;
    balloon.style.animationDuration = 4 + Math.random()*3 + "s";
    balloonArea.appendChild(balloon);

    setTimeout(() => balloon.remove(), 7000);
}

setInterval(createBalloon, 500);

const popup = document.getElementById("popup");
document.getElementById("openNote").onclick = () => popup.classList.remove("hidden");
document.getElementById("closeNote").onclick = () => popup.classList.add("hidden");
