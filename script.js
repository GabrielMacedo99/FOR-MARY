const startDate = new Date(
    2025,
    5,
    7,
    12,
    0
);

function updateCounter(){

    const now = new Date();

    const diff = now - startDate;

    const days =
        Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor(diff / (1000 * 60 * 60)) % 24;

    const minutes =
        Math.floor(diff / (1000 * 60)) % 60;

    const seconds =
        Math.floor(diff / 1000) % 60;

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCounter, 1000);

updateCounter();

function showLove(){

    document.getElementById("surpriseBox").style.display = "block";

    for(let i = 0; i < 50; i++){

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.classList.add("heart");

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 3 + 3 + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);
    }
}
let isPlaying = false;

function toggleMusic(){

    const music =
        document.getElementById("bgMusic");

    const button =
        document.getElementById("playBtn");

    if(!isPlaying){

        music.volume = 0.4;

        music.play();

        button.innerHTML =
            "⏸ Pausar Música";

        isPlaying = true;

    }else{

        music.pause();

        button.innerHTML =
            "▶ Tocar Música";

        isPlaying = false;
    }

}