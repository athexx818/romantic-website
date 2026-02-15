// Floating Love Emojis
const emojis = ["💖", "💕", "💘", "💗", "💞", "😍"];

function createEmojis() {
    const container = document.querySelector(".emoji-container");
    if (!container) return;

    for (let i = 0; i < 25; i++) {
        let emoji = document.createElement("span");
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + "vw";
        emoji.style.animationDuration = (5 + Math.random() * 5) + "s";
        container.appendChild(emoji);
    }
}
createEmojis();

// Video Play Function
function playVideo() {
    const video = document.getElementById("video1");
    video.play();
}

// Supra Car Loading Page Transition
function goToPage(page) {
    const loader = document.getElementById("loader");
    loader.style.display = "flex";

    setTimeout(() => {
        window.location.href = page;
    }, 2000);
}
