
// ===== 1. 即時日期與時間 =====

function updateClock() {
    const now = new Date();

    document.getElementById("date").textContent =
        now.toLocaleDateString("zh-TW", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long"
        });

    document.getElementById("time").textContent =
        now.toLocaleTimeString("zh-TW", {
            hour12: false
        });
}

updateClock();
setInterval(updateClock, 1000);


// ===== 2. 隨機鼓勵語錄 =====

const quotes = [
    "You are doing better than you think. ♡",
    "Every day is a new beginning. ✨",
    "Believe in yourself!",
    "Small steps lead to big dreams. 🌷",
    "You deserve all the happiness in the world. ♡",
    "Don't forget to take care of yourself.",
    "Keep shining, little star! ⭐"
];

document.getElementById("quoteBtn").addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
        quotes[randomIndex];
});


// ===== 3. 點擊愛心動畫 =====

document.addEventListener("click", function(event) {

    if (event.target.closest("a, button")) return;

    const heart = document.createElement("span");

    heart.textContent = "♥";
    heart.className = "heart-pop";

    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 1000);
});
