const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const memoryBtn = document.getElementById("memoryBtn");

/* MUSIC: north - clairo */

function updateMusicButton() {
    if (!musicBtn || !music) return;

    musicBtn.textContent = music.paused
        ? "🎵 Play Music"
        : "⏸ Pause Music";
}

/* OPEN WEBSITE */

if (openBtn && opening && mainContent) {
    openBtn.addEventListener("click", async () => {

        /* Start the background song.
           Make sure the audio source in index.html points to north.mp3. */
        if (music) {
            try {
                await music.play();
            } catch (error) {
                console.log("Musik belum bisa diputar:", error);
                updateMusicButton();
            }
        }

        /* BURGUNDY + BABY PINK CONFETTI */

        const fallingIcons = ["♡", "♥", "🤍", "✧", "✨"];

        for (let i = 0; i < 80; i++) {
            const item = document.createElement("div");

            item.textContent =
                fallingIcons[Math.floor(Math.random() * fallingIcons.length)];

            item.classList.add("falling");
            item.style.left = Math.random() * 100 + "vw";
            item.style.fontSize = (Math.random() * 20 + 18) + "px";
            item.style.animationDuration = (Math.random() * 2 + 2) + "s";
            item.style.color = Math.random() > 0.5 ? "#F5B7BD" : "#630625";

            document.body.appendChild(item);

            setTimeout(() => item.remove(), 4500);
        }

        /* OPENING TRANSITION */

        openBtn.disabled = true;
        opening.style.transition = "opacity 1s ease";
        opening.style.opacity = "0";

        setTimeout(() => {
            opening.style.display = "none";
            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 1000);
    });
}

/* OUR MEMORIES BUTTON */

if (memoryBtn) {
    memoryBtn.addEventListener("click", () => {
        const memories = document.getElementById("memories");

        if (memories) {
            memories.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}

/* MUSIC BUTTON */

if (musicBtn && music) {
    musicBtn.addEventListener("click", async () => {
        if (music.paused) {
            try {
                await music.play();
            } catch (error) {
                console.log("Musik belum bisa diputar:", error);
            }
        } else {
            music.pause();
        }

        updateMusicButton();
    });

    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);
}

/* AUTO PHOTO SLIDER: 5 PHOTOS */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
let sliderInterval = null;

function showSlide(index) {
    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}

/* Make the dots clickable */

dots.forEach((dot, index) => {
    dot.style.cursor = "pointer";

    dot.addEventListener("click", () => {
        showSlide(index);
        startSlider();
    });
});

/* Change photo every 3 seconds */

function startSlider() {
    if (sliderInterval) {
        clearInterval(sliderInterval);
    }

    sliderInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 3000);
}

showSlide(0);
startSlider();

/* FLOATING HEARTS */

const heartsContainer = document.querySelector(".hearts");
const heartIcons = ["♡", "♥", "🤍"];

function createHeart() {
    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.textContent =
        heartIcons[Math.floor(Math.random() * heartIcons.length)];

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (Math.random() * 20 + 18) + "px";
    heart.style.animationDuration = (Math.random() * 5 + 8) + "s";
    heart.style.color = Math.random() > 0.5
        ? "rgba(245,183,189,.45)"
        : "rgba(255,248,247,.35)";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 700);

/* INITIAL MUSIC BUTTON LABEL */

updateMusicButton();
