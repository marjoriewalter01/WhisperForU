const tg = window.Telegram.WebApp;

// Initialize Telegram Mini App
tg.ready();
tg.expand();

// Elements
const openButton = document.getElementById("openWhisper");
const closeButton = document.getElementById("closeWhisper");
const popup = document.getElementById("whisperPopup");
const whisperText = document.getElementById("whisperText");

// Open popup
openButton.addEventListener("click", () => {

    popup.classList.remove("hidden");

    tg.HapticFeedback.impactOccurred("light");

});

// Close popup
closeButton.addEventListener("click", () => {

    popup.classList.add("hidden");

    tg.HapticFeedback.impactOccurred("light");

});

// Close when clicking outside
popup.addEventListener("click", (event) => {

    if (event.target === popup) {
        popup.classList.add("hidden");
    }

});

// Telegram user information
const user = tg.initDataUnsafe?.user;

if (user) {

    console.log("Telegram User ID:", user.id);
    console.log("Telegram Name:", user.first_name);

}

// Telegram theme
tg.setHeaderColor("#eeeafa");
tg.setBackgroundColor("#eeeafa");
