
document.addEventListener("DOMContentLoaded", function () {

    const welcome = document.getElementById("welcome");
    const mainContent = document.getElementById("main-content");
    const giftButton = document.getElementById("open-gift");
    const gift = document.getElementById("gift");

    // Open gift by clicking either the present or button
    function openGift() {

        gift.textContent = "✨";
        gift.style.transform = "scale(1.4)";

        setTimeout(function () {
            welcome.classList.add("hidden");
            mainContent.classList.remove("hidden");
            window.scrollTo(0, 0);
        }, 600);
    }

    giftButton.addEventListener("click", openGift);
    gift.addEventListener("click", openGift);

    // Open and close letter
    const letterButton = document.getElementById("open-letter");
    const letter = document.getElementById("letter-content");

    letterButton.addEventListener("click", function () {

        letter.classList.toggle("hidden");

        letterButton.textContent =
            letter.classList.contains("hidden")
            ? "Open your letter 💌"
            : "Close your letter ✉️";

    });

    // Falling snow
    const snowContainer = document.getElementById("snow-container");

    for (let i = 0; i < 45; i++) {

        const snow = document.createElement("div");

        snow.classList.add("snowflake");
        snow.textContent = "❄";

        snow.style.left = Math.random() * 100 + "%";
        snow.style.fontSize = (Math.random() * 10 + 8) + "px";
        snow.style.animationDuration = (Math.random() * 8 + 5) + "s";
        snow.style.animationDelay = Math.random() * 10 + "s";

        snowContainer.appendChild(snow);

    }

});
