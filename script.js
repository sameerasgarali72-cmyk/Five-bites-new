
// ===================================
// FIVE BITES - JAVASCRIPT
// ===================================

const crew = [
    "NADIM",
    "MAAZ",
    "MAHESH",
    "FAIZ",
    "FARHAN"
];

const drawButton = document.getElementById("drawButton");
const treatDisplay = document.querySelector(".treat-box h2");

// Save and load draw history
let drawHistory = JSON.parse(
    localStorage.getItem("fiveBitesDrawHistory")
) || [];

// Keep only valid crew names
drawHistory = drawHistory.filter(name => crew.includes(name));

// Save history
function saveDrawHistory() {
    localStorage.setItem(
        "fiveBitesDrawHistory",
        JSON.stringify(drawHistory)
    );
}

// Select a random friend
function pickLuckyFriend() {

    // All five have received a turn
    if (drawHistory.length >= crew.length) {
        treatDisplay.textContent = "ALL DONE!";
        drawButton.textContent = "START NEW ROUND";
        return;
    }

    // Find friends who have not received a turn
    const remainingFriends = crew.filter(
        name => !drawHistory.includes(name)
    );

    // Random selection
    const randomIndex = Math.floor(
        Math.random() * remainingFriends.length
    );

    const luckyFriend = remainingFriends[randomIndex];

    // Save selected friend
    drawHistory.push(luckyFriend);
    saveDrawHistory();

    // Show result
    treatDisplay.textContent = luckyFriend;

    drawButton.textContent =
        drawHistory.length === crew.length
            ? "ROUND COMPLETED"
            : "PICK NEXT NAME";
}

// Button click
drawButton.addEventListener("click", function () {

    if (drawHistory.length >= crew.length) {

        // Start a fresh round
        drawHistory = [];
        saveDrawHistory();

        treatDisplay.textContent = "?????";
        drawButton.textContent = "PICK A NAME";

        return;
    }

    pickLuckyFriend();
});

// Restore completed round after refresh
if (drawHistory.length >= crew.length) {
    treatDisplay.textContent = "ALL DONE!";
    drawButton.textContent = "START NEW ROUND";
}

// ===================================
// END OF LUCKY DRAW
// ===================================
