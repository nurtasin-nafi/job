// Requirement #7: Current Date & Time
function updateTime() {
    const timeDisplay = document.getElementById("date-time");
    if (timeDisplay) {
        const now = new Date();
        timeDisplay.innerHTML = now.toLocaleString();
    }
}

document.addEventListener("DOMContentLoaded", function() {
    setInterval(updateTime, 1000);
    updateTime();
});

// Simple alert for Newsletter
function subscribe() {
    alert("Thank you for subscribing to our newsletter!");
}